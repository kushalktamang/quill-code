import { roleEnum, modeEnum } from "@quillcode/database/enums";
import { messages, sessions } from "@quillcode/database/schema";
import { findSupportedChatModel, messagePartsSchema } from "@quillcode/shared";
import { createSelectSchema } from "drizzle-orm/zod";
import { z } from "zod";

const dateAsString = z.date().transform((d) => d.toISOString());

export const createSessionSchema = z.object({
  title: z.string(),
  cwd: z.string().optional(),
  initialMessage: z
    .object({
      role: z.enum(roleEnum.enumValues),
      content: z.string(),
      mode: z.enum(modeEnum.enumValues),
      model: z.string().refine((id) => Boolean(findSupportedChatModel(id)), "Unsupported model"),
    })
    .optional(),
});

export const messageSchema = createSelectSchema(messages, {
  createdAt: dateAsString,
  parts: messagePartsSchema.nullable(),
});

export const sessionSchema = createSelectSchema(sessions, {
  createdAt: dateAsString,
  updatedAt: dateAsString,
})
  .pick({
    id: true,
    title: true,
    cwd: true,
    userId: true,
    createdAt: true,
    updatedAt: true,
  })
  .extend({
    messages: z.array(messageSchema),
  });

export const sessionSummarySchema = sessionSchema.pick({
  id: true,
  title: true,
  createdAt: true,
});
