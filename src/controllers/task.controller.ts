import { Request, Response } from "express";
import { STATUS_CODES } from "../constants/status-codes";
import { ApiResponse } from "../utils/api-response";
import { AsyncHandler } from "../utils/async-handler";
import {
  createTask,
  deleteTask,
  getTaskById,
  listTasks,
  markTaskAsCompleted,
  updateTask
} from "../services/task.service";
import {
  parseCreateTaskInput,
  parseTaskIdParam,
  parseUpdateTaskInput
} from "../validators/task.validator";

export const createTaskController = AsyncHandler(
  async (req: Request, res: Response) => {
    const payload = parseCreateTaskInput(req.body);
    const task = await createTask(payload);

    return ApiResponse.created(res, "Task created successfully", task);
  }
);

export const listTasksController = AsyncHandler(
  async (_req: Request, res: Response) => {
    const tasks = await listTasks();

    return ApiResponse.ok(res, "Tasks fetched successfully", {
      tasks,
      total: tasks.length
    });
  }
);

export const getTaskByIdController = AsyncHandler(
  async (req: Request, res: Response) => {
    const { taskId } = parseTaskIdParam(req.params);
    const task = await getTaskById(taskId);

    return ApiResponse.ok(res, "Task fetched successfully", task);
  }
);

export const updateTaskController = AsyncHandler(
  async (req: Request, res: Response) => {
    const { taskId } = parseTaskIdParam(req.params);
    const payload = parseUpdateTaskInput(req.body);
    const task = await updateTask(taskId, payload);

    return ApiResponse.ok(res, "Task updated successfully", task);
  }
);

export const markTaskAsCompletedController = AsyncHandler(
  async (req: Request, res: Response) => {
    const { taskId } = parseTaskIdParam(req.params);
    const task = await markTaskAsCompleted(taskId);

    return ApiResponse.ok(res, "Task marked as completed", task);
  }
);

export const deleteTaskController = AsyncHandler(
  async (req: Request, res: Response) => {
    const { taskId } = parseTaskIdParam(req.params);
    const task = await deleteTask(taskId);

    return ApiResponse.Success(
      res,
      "Task deleted successfully",
      {
        id: task.id
      },
      STATUS_CODES.OK
    );
  }
);
