import { expect, test } from "vite-plus/test";
import winston from "winston";

import { createLogger } from "../src/index.ts";

test("createLogger registers constructed Winston transports", () => {
  const productionLogger = createLogger({ service: "test", isProduction: true });

  try {
    expect(
      productionLogger.transports.some(
        (transport) => transport instanceof winston.transports.Console,
      ),
    ).toBe(true);
    expect(
      productionLogger.transports.some((transport) => transport instanceof winston.transports.File),
    ).toBe(false);
  } finally {
    productionLogger.close();
  }

  const developmentLogger = createLogger({
    service: "test",
    isProduction: false,
    logDir: "/tmp/quill-code-logger-test",
  });

  try {
    expect(
      developmentLogger.transports.filter(
        (transport) => transport instanceof winston.transports.Console,
      ),
    ).toHaveLength(1);
    expect(
      developmentLogger.transports.filter(
        (transport) => transport instanceof winston.transports.File,
      ),
    ).toHaveLength(2);
  } finally {
    developmentLogger.close();
  }
});
