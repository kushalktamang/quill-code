import { expect, test } from "vite-plus/test";

import { oxfmt, oxlint } from "../src/index.ts";

test("exports both configurations", () => {
  expect(oxlint).toBeDefined();
  expect(oxfmt).toBeDefined();
  expect(oxlint).not.toBe(oxfmt);
  expect(oxfmt).not.toBe(oxlint);
});
