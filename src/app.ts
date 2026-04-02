import express, { Express, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { notFoundHandler } from "./middlewares/not-found-handler";
import { errorHandler } from "./middlewares/error-handler";
import healthRoutes from "./routes/health.routes";
import taskRoutes from "./routes/task.routes";
import { setupSwagger } from "./configs/swagger";
import env from "./configs/env";

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: env.CORS_ORIGIN || "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    credentials: true
  })
);
app.use(helmet());
app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

setupSwagger(app);

app.get("/", (_req: Request, res: Response) => {
  if (env.NODE_ENV === "development") {
    return res.redirect("/api/docs");
  }

  return res.redirect("/api/v1/health");
});

app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/tasks", taskRoutes);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
