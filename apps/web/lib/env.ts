import crypto from "node:crypto";

import { z } from "zod";

const generatedDevelopmentSecret = crypto.randomBytes(32).toString("hex");

const emptyStringToUndefined = (value: unknown) => {
  if (typeof value !== "string") {
    return value;
  }

  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
};

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  DATABASE_URL: z.string().default("file:./dev.db"),
  SESSION_SECRET: z.string().min(32),
  OPENAI_BASE_URL: z.preprocess(emptyStringToUndefined, z.string().url().optional()),
  OPENAI_API_KEY: z.preprocess(emptyStringToUndefined, z.string().min(1).optional()),
  OLLAMA_BASE_URL: z.string().url().default("http://127.0.0.1:11434"),
  DEMO_MODE: z.enum(["true", "false"]).default("true")
});

const parsedEnv = envSchema.safeParse({
  NODE_ENV: process.env.NODE_ENV,
  APP_URL: process.env.APP_URL,
  DATABASE_URL: process.env.DATABASE_URL,
  SESSION_SECRET: process.env.SESSION_SECRET ?? (process.env.NODE_ENV === "production" ? undefined : generatedDevelopmentSecret),
  OPENAI_BASE_URL: process.env.OPENAI_BASE_URL,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL,
  DEMO_MODE: process.env.DEMO_MODE
});

if (!parsedEnv.success) {
  throw new Error(parsedEnv.error.issues.map((issue) => issue.message).join(", "));
}

export const env = parsedEnv.data;
