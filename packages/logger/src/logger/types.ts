type LogLevel = "debug" | "info" | "warn" | "error" | "fatal";

interface LoggerOptions {
  service: string;
  level?: LogLevel;
  isProduction?: boolean;
  logDir?: string;
}

export type { LogLevel, LoggerOptions };
