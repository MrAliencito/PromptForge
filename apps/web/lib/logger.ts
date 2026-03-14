type LogLevel = "info" | "warn" | "error";

const REDACTED_KEYS = ["authorization", "cookie", "password", "secret", "token", "apiKey", "openAiApiKey"];

function redactMeta(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => redactMeta(item));
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        REDACTED_KEYS.some((candidate) => key.toLowerCase().includes(candidate.toLowerCase())) ? "[REDACTED]" : redactMeta(nestedValue)
      ])
    );
  }

  return value;
}

export function log(level: LogLevel, message: string, meta?: Record<string, unknown>) {
  const payload = {
    level,
    message,
    meta: redactMeta(meta),
    timestamp: new Date().toISOString()
  };

  if (level === "error") {
    console.error(payload);
    return;
  }

  if (level === "warn") {
    console.warn(payload);
    return;
  }

  console.info(payload);
}
