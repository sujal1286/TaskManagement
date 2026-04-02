import { z } from "zod";
import { ApiError } from "../utils/api-error";

const normalizeEmptyStringToUndefined = (value: unknown) => {
  if (typeof value !== "string") return value;

  const trimmedValue = value.trim();
  return trimmedValue === "" ? undefined : trimmedValue;
};

const normalizeEmptyStringToNull = (value: unknown) => {
  if (typeof value !== "string") return value;

  const trimmedValue = value.trim();
  return trimmedValue === "" ? null : trimmedValue;
};

const taskTitleSchema = z
  .string()
  .trim()
  .min(1, "Task title is required")
  .max(120, "Task title must be 120 characters or less");

const taskDescriptionSchema = z
  .string()
  .trim()
  .max(2000, "Task description must be 2000 characters or less");

const taskCategorySchema = z
  .string()
  .trim()
  .max(80, "Category must be 80 characters or less");

const taskDueDateSchema = z
  .string()
  .trim()
  .refine(
    value => !Number.isNaN(new Date(value).getTime()),
    "Due date must be a valid date"
  );

const createTaskSchema = z.object({
  title: taskTitleSchema,
  description: taskDescriptionSchema.optional().transform(value => value ?? ""),
  category: z.preprocess(
    normalizeEmptyStringToUndefined,
    taskCategorySchema.optional()
  ),
  dueDate: z.preprocess(
    normalizeEmptyStringToUndefined,
    taskDueDateSchema.optional()
  )
});

const updateTaskSchema = z
  .object({
    title: taskTitleSchema.optional(),
    description: taskDescriptionSchema.optional(),
    category: z.preprocess(
      normalizeEmptyStringToNull,
      z.union([taskCategorySchema, z.null()]).optional()
    ),
    dueDate: z.preprocess(
      normalizeEmptyStringToNull,
      z.union([taskDueDateSchema, z.null()]).optional()
    )
  })
  .refine(
    value =>
      value.title !== undefined ||
      value.description !== undefined ||
      value.category !== undefined ||
      value.dueDate !== undefined,
    {
      message: "Provide at least one field to update"
    }
  );

const taskIdParamSchema = z.object({
  taskId: z.coerce
    .number()
    .int("Task id must be a whole number")
    .positive("Task id must be a positive number")
});

type ValidationErrorPayload = Record<string, string[]>;

const formatValidationErrors = (
  error: z.ZodError
): ValidationErrorPayload | undefined => {
  const flattened = error.flatten();
  const fieldErrors: ValidationErrorPayload = {};

  for (const [key, value] of Object.entries(flattened.fieldErrors)) {
    if (!Array.isArray(value) || value.length === 0) continue;

    fieldErrors[key] = value;
  }

  if (flattened.formErrors.length === 0) {
    return Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined;
  }

  return {
    ...fieldErrors,
    form: flattened.formErrors
  };
};

const parseWithSchema = <T>(schema: z.ZodType<T>, payload: unknown): T => {
  const result = schema.safeParse(payload);

  if (result.success) return result.data;

  throw ApiError.badRequest(
    "Validation failed",
    formatValidationErrors(result.error)
  );
};

const ensureRequestBody = (payload: unknown) => {
  if (payload === undefined || payload === null) {
    throw ApiError.badRequest("Request body is required");
  }

  return payload;
};

const assertCompletionFieldsAreNotUpdated = (payload: unknown) => {
  if (
    typeof payload === "object" &&
    payload !== null &&
    ("status" in payload || "completedAt" in payload)
  ) {
    throw ApiError.badRequest(
      "Use the dedicated completion endpoint to mark a task as completed"
    );
  }
};

export const parseCreateTaskInput = (payload: unknown) =>
  parseWithSchema(createTaskSchema, ensureRequestBody(payload));

export const parseUpdateTaskInput = (payload: unknown) => {
  const requestBody = ensureRequestBody(payload);

  assertCompletionFieldsAreNotUpdated(requestBody);
  return parseWithSchema(updateTaskSchema, requestBody);
};

export const parseTaskIdParam = (payload: unknown) =>
  parseWithSchema(taskIdParamSchema, payload);

export type CreateTaskInput = z.output<typeof createTaskSchema>;
export type UpdateTaskInput = z.output<typeof updateTaskSchema>;
