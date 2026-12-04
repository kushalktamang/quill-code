import { z } from "@hono/zod-openapi";

const internalErrorSchema = z
  .object({
    error: z.string(),
  })
  .openapi({
    example: { error: "Internal server error" },
  });

export default internalErrorSchema;
