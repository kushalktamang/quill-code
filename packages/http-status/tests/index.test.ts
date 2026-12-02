import { expect, test } from "vite-plus/test";

import { HttpStatusCodes, HttpStatusPhrases } from "../src/index.ts";

test("exports HTTP status codes and phrases", () => {
  expect(HttpStatusCodes.OK).toBe(200);
  expect(HttpStatusPhrases.OK).toBe("OK");
  expect(HttpStatusCodes.NOT_FOUND).toBe(404);
  expect(HttpStatusPhrases.NOT_FOUND).toBe("Not Found");
});
