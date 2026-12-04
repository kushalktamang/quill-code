import db from "@quillcode/database/drizzle";
import { messages, sessions } from "@quillcode/database/schema";
import { HttpStatusCodes, HttpStatusPhrases } from "@quillcode/http-status";

import type { ServerRouteHandler } from "../../types";
import { sessionSchema, sessionSummarySchema } from "./schema";
import type { CreateRoute, GetOneRoute, ListRoute } from "./sessionsRoute";

const LOCAL_USER_ID = "local";

export const list: ServerRouteHandler<ListRoute> = async (c) => {
  const sessions = await db.query.sessions.findMany({
    where: { userId: LOCAL_USER_ID },
    orderBy: (session, { desc }) => [desc(session.createdAt)],
    columns: {
      id: true,
      title: true,
      createdAt: true,
    },
  });
  return c.json(
    sessions.map((session) => sessionSummarySchema.parse(session)),
    HttpStatusCodes.OK,
  );
};

export const getOne: ServerRouteHandler<GetOneRoute> = async (c) => {
  const { id } = c.req.valid("param");
  const session = await db.query.sessions.findFirst({
    where: { id, userId: LOCAL_USER_ID },
    with: {
      messages: {
        orderBy: { createdAt: "asc" },
      },
    },
  });

  if (session === undefined) {
    return c.json(
      {
        message: HttpStatusPhrases.NOT_FOUND,
      },
      HttpStatusCodes.NOT_FOUND,
    );
  }

  return c.json(sessionSchema.parse(session), HttpStatusCodes.OK);
};

export const create: ServerRouteHandler<CreateRoute> = async (c) => {
  const { initialMessage, ...data } = c.req.valid("json");
  const sessionId = crypto.randomUUID();
  const sessionInsert = db
    .insert(sessions)
    .values({
      id: sessionId,
      ...data,
      userId: LOCAL_USER_ID,
    })
    .returning();

  if (initialMessage === undefined) {
    const [createdSession] = await sessionInsert;
    if (createdSession === undefined) {
      throw new Error("Failed to create session");
    }

    return c.json(
      sessionSchema.parse({ ...createdSession, messages: [] }),
      HttpStatusCodes.CREATED,
    );
  }

  const [createdSessions, createdMessages] = await db.batch([
    sessionInsert,
    db
      .insert(messages)
      .values({
        ...initialMessage,
        sessionId,
        status: "COMPLETE",
      })
      .returning(),
  ]);
  const [createdSession] = createdSessions;

  if (createdSession === undefined) {
    throw new Error("Failed to create session");
  }

  return c.json(
    sessionSchema.parse({ ...createdSession, messages: createdMessages }),
    HttpStatusCodes.CREATED,
  );
};
