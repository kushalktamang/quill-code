import { HttpStatusPhrases } from "@quillcode/http-status";

import createMessageObjectSchema from "./createMessageObject";

const notFoundSchema = createMessageObjectSchema(HttpStatusPhrases.NOT_FOUND);

export default notFoundSchema;
