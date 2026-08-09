import { randomBytes, scryptSync } from "node:crypto";

const password = process.env.ADMIN_PASSWORD_INPUT;
if (typeof password !== "string" || password.length < 10 || password.length > 256) {
  process.stderr.write("ADMIN_PASSWORD_INPUT must be between 10 and 256 characters.\n");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64, {
  N: 32_768,
  r: 8,
  p: 1,
  maxmem: 64 * 1024 * 1024,
});

process.stdout.write(
  [
    "scrypt",
    "32768",
    "8",
    "1",
    salt.toString("base64url"),
    hash.toString("base64url"),
  ].join("$"),
);
