import type { Hook } from "@hono/zod-openapi";
import { HttpStatusCodes } from "@quillcode/http-status";
import type { Env } from "hono";

const defaultHook = <E extends Env>(
  ...[result, c]: Parameters<Hook<unknown, E, string, unknown>>
) => {
  if (!result.success) {
    const issues = result.error.issues.map(({ code, path, message }) => ({
      code,
      path: path.filter((part): part is string | number => typeof part !== "symbol"),
      message,
    }));

    return c.json(
      {
        success: false as const,
        error: { issues },
      },
      HttpStatusCodes.UNPROCESSABLE_ENTITY,
    );
  }
};

export default defaultHook;
