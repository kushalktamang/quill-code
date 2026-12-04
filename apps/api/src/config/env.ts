import path from "node:path";

import { config } from "dotenv";
import { z } from "zod";

const nodeEnv = process.env.NODE_ENV;
let envFile: string | undefined = ".env";

if (nodeEnv === "test") {
  envFile = ".env.test";
} else if (nodeEnv === "staging") {
  envFile = ".env.staging";
} else if (nodeEnv === "production") {
  envFile = undefined;
}

if (envFile !== undefined) {
  config({
    path: path.resolve(import.meta.dir, "../../", envFile),
    quiet: true,
  });
}

if (
  process.env.NODE_ENV === "development" ||
  (nodeEnv === undefined && process.env.NODE_ENV === undefined)
) {
  config({
    path: path.resolve(import.meta.dir, "../../../../packages/database/.env"),
    quiet: true,
  });
}

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "staging", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65_535).default(8081),
  DATABASE_URL: z.string().min(1),
  LOG_LEVEL: z
    .enum(["error", "warn", "info", "http", "verbose", "debug", "silly", "silent"])
    .default("info"),
});

type Env = z.infer<typeof envSchema>;

const result = envSchema.safeParse(process.env);

if (!result.success) {
  /* oxlint-disable no-console -- runs before the logger exists */
  console.error("Invalid env:");
  console.error(z.flattenError(result.error).fieldErrors);
  /* oxlint-enable no-console */
  process.exit(1);
}

const env: Env = result.data;

export default env;
