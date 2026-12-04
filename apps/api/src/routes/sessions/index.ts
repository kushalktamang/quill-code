import { createRouter } from "../../lib/createServer";
import * as handler from "./sessionsHandler";
import * as routes from "./sessionsRoute";

const router = createRouter()
  .openapi(routes.list, handler.list)
  .openapi(routes.create, handler.create)
  .openapi(routes.getOne, handler.getOne);

export default router;
