import swaggerAutoGen from "swagger-autogen";

const doc = {
  info: {
    title: "Task Management API",
    description:
      "REST API for managing tasks, built with Express, Drizzle ORM, and MySQL.",
    version: "1.0.0"
  },
  host: "localhost:9000",
  schemes: ["http"],
  tags: [
    {
      name: "Health",
      description: "Application health-check endpoints"
    },
    {
      name: "Tasks",
      description: "Task management endpoints"
    }
  ],
  definitions: {
    Task: {
      id: 1,
      title: "Prepare internship assignment",
      description: "Build the task management API and polish the README.",
      status: "pending",
      category: "Interview",
      dueDate: "2026-04-10T09:00:00.000Z",
      completedAt: null,
      createdAt: "2026-04-03T08:30:00.000Z",
      updatedAt: "2026-04-03T08:30:00.000Z"
    },
    CreateTaskRequest: {
      title: "Prepare internship assignment",
      description: "Build the task management API and polish the README.",
      category: "Interview",
      dueDate: "2026-04-10T09:00:00.000Z"
    },
    UpdateTaskRequest: {
      title: "Prepare internship assignment",
      description: "Finalize validation and Swagger docs.",
      category: "Backend",
      dueDate: "2026-04-11T09:00:00.000Z"
    }
  }
};

const outputFile = "./src/docs/swagger.json";
const endpointsFiles = ["./src/app.ts"];

swaggerAutoGen(outputFile, endpointsFiles, doc);
