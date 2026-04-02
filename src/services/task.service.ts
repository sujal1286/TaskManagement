import { desc, eq } from "drizzle-orm";
import db from "../configs/db";
import { tasksTable } from "../drizzle";
import { ApiError } from "../utils/api-error";
import type {
  CreateTaskInput,
  UpdateTaskInput
} from "../validators/task.validator";

type Task = typeof tasksTable.$inferSelect;

const findTaskById = async (taskId: number): Promise<Task | null> => {
  const [task] = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.id, taskId));

  return task ?? null;
};

const getTaskOrThrow = async (taskId: number): Promise<Task> => {
  const task = await findTaskById(taskId);

  if (!task) {
    throw ApiError.notFound(`Task with id ${taskId} was not found`);
  }

  return task;
};

const toNullableDate = (value?: string | null) => {
  if (value === undefined) return undefined;
  if (value === null) return null;
  return new Date(value);
};

export const createTask = async (payload: CreateTaskInput): Promise<Task> => {
  const [insertedTask] = await db
    .insert(tasksTable)
    .values({
      title: payload.title,
      description: payload.description,
      category: payload.category ?? null,
      dueDate: toNullableDate(payload.dueDate) ?? null
    })
    .$returningId();

  return getTaskOrThrow(Number(insertedTask.id));
};

export const listTasks = async (): Promise<Task[]> => {
  return db
    .select()
    .from(tasksTable)
    .orderBy(desc(tasksTable.createdAt), desc(tasksTable.id));
};

export const getTaskById = async (taskId: number): Promise<Task> => {
  return getTaskOrThrow(taskId);
};

export const updateTask = async (
  taskId: number,
  payload: UpdateTaskInput
): Promise<Task> => {
  await getTaskOrThrow(taskId);

  await db
    .update(tasksTable)
    .set({
      ...(payload.title !== undefined && { title: payload.title }),
      ...(payload.description !== undefined && {
        description: payload.description
      }),
      ...(payload.category !== undefined && { category: payload.category }),
      ...(payload.dueDate !== undefined && {
        dueDate: toNullableDate(payload.dueDate)
      })
    })
    .where(eq(tasksTable.id, taskId));

  return getTaskOrThrow(taskId);
};

export const markTaskAsCompleted = async (taskId: number): Promise<Task> => {
  const task = await getTaskOrThrow(taskId);

  if (task.status === "completed") {
    throw ApiError.conflict("Task is already marked as completed");
  }

  await db
    .update(tasksTable)
    .set({
      status: "completed",
      completedAt: new Date()
    })
    .where(eq(tasksTable.id, taskId));

  return getTaskOrThrow(taskId);
};

export const deleteTask = async (taskId: number): Promise<Task> => {
  const task = await getTaskOrThrow(taskId);

  await db.delete(tasksTable).where(eq(tasksTable.id, taskId));

  return task;
};
