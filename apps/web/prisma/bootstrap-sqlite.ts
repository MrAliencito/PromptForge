import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const filePath = path.resolve(process.cwd(), "prisma", "dev.db");
const envLocalPath = path.resolve(process.cwd(), ".env.local");

if (!fs.existsSync(filePath)) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, "");
}

const sessionSecretPattern = /^SESSION_SECRET=/m;

if (!fs.existsSync(envLocalPath)) {
  fs.writeFileSync(envLocalPath, `SESSION_SECRET=${crypto.randomBytes(32).toString("hex")}\n`, "utf8");
} else {
  const envLocal = fs.readFileSync(envLocalPath, "utf8");

  if (!sessionSecretPattern.test(envLocal)) {
    fs.appendFileSync(envLocalPath, `\nSESSION_SECRET=${crypto.randomBytes(32).toString("hex")}\n`, "utf8");
  }
}
