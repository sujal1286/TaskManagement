import { drizzle } from "drizzle-orm/mysql2";
import * as schema from "../drizzle";
import env from "./env";

const db = drizzle<typeof schema>(env.DATABASE_URL, {
  schema,
  mode: "default",
  logger: env.NODE_ENV === "development"
});

export default db;
