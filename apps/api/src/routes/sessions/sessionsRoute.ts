import { createRoute, z } from "@hono/zod-openapi";
import { HttpStatusCodes } from "@quillcode/http-status";

import jsonContent from "../../openapi/helpers/jsonContent";
import createErrorSchema from "../../openapi/schemas/createErrorSchema";
import idUUIDParamsSchema from "../../openapi/schemas/idUuidParams";
import internalErrorSchema from "../../openapi/schemas/internalErrorSchema";
import notFoundSchema from "../../openapi/schemas/notFoundSchema";
import { createSessionSchema, sessionSchema, sessionSummarySchema } from "./schema";

const validationErrorSchema = createErrorSchema(createSessionSchema);
const validationErrorResponse = jsonContent(validationErrorSchema, "Validation error");
const internalErrorResponse = jsonContent(internalErrorSchema, "Internal server error");

export const list = createRoute({
  tags: ["Sessions"],
  method: "get",
  path: "/sessions",
  summary: "List sessions",
  responses: {
    [HttpStatusCodes.OK]: jsonContent(z.array(sessionSummarySchema), "Session list"),
    [HttpStatusCodes.INTERNAL_SERVER_ERROR]: internalErrorResponse,
  },
});

export const getOne = createRoute({
  tags: ["Sessions"],
  method: "get",
  path: "/sessions/{id}",
  summary: "Get a session",
  request: { params: idUUIDParamsSchema },
  responses: {
    [HttpStatusCodes.OK]: jsonContent(sessionSchema, "The session"),
    [HttpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, "Session not found"),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: validationErrorResponse,
    [HttpStatusCodes.INTERNAL_SERVER_ERROR]: internalErrorResponse,
  },
});

export const create = createRoute({
  tags: ["Sessions"],
  method: "post",
  path: "/sessions",
  summary: "Create a session",
  request: {
    body: { content: { "application/json": { schema: createSessionSchema } }, required: true },
  },
  responses: {
    [HttpStatusCodes.CREATED]: jsonContent(sessionSchema, "The created session"),
    [HttpStatusCodes.UNPROCESSABLE_ENTITY]: validationErrorResponse,
    [HttpStatusCodes.INTERNAL_SERVER_ERROR]: internalErrorResponse,
  },
});

export type ListRoute = typeof list;
export type GetOneRoute = typeof getOne;
export type CreateRoute = typeof create;
