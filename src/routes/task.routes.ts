import { Router } from "express";
import {
  createTaskController,
  deleteTaskController,
  getTaskByIdController,
  listTasksController,
  markTaskAsCompletedController,
  updateTaskController
} from "../controllers/task.controller";

const router = Router();

router.get(
  "/",
  /*
    #swagger.tags = ['Tasks']
    #swagger.summary = 'Fetch all tasks'
    #swagger.description = 'Returns every stored task ordered by latest created first.'
  */
  listTasksController
);

router.post(
  "/",
  /*
    #swagger.tags = ['Tasks']
    #swagger.summary = 'Create a task'
    #swagger.description = 'Creates a new task with a required title and optional metadata.'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      required: true,
      schema: { $ref: '#/definitions/CreateTaskRequest' }
    }
  */
  createTaskController
);

router.get(
  "/:taskId",
  /*
    #swagger.tags = ['Tasks']
    #swagger.summary = 'Fetch a single task'
  */
  getTaskByIdController
);

router.patch(
  "/:taskId",
  /*
    #swagger.tags = ['Tasks']
    #swagger.summary = 'Update task details'
    #swagger.description = 'Allows editing title, description, category, and due date.'
    #swagger.consumes = ['application/json']
    #swagger.parameters['body'] = {
      in: 'body',
      required: true,
      schema: { $ref: '#/definitions/UpdateTaskRequest' }
    }
  */
  updateTaskController
);

router.patch(
  "/:taskId/complete",
  /*
    #swagger.tags = ['Tasks']
    #swagger.summary = 'Mark a task as completed'
    #swagger.description = 'Rejects the request when the task is already completed.'
  */
  markTaskAsCompletedController
);

router.delete(
  "/:taskId",
  /*
    #swagger.tags = ['Tasks']
    #swagger.summary = 'Delete a task'
  */
  deleteTaskController
);

export default router;
