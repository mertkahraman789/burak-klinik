import { scryptSync, timingSafeEqual } from "node:crypto";

const password = process.env.ADMIN_PASSWORD_INPUT;
const encodedHash = process.env.ADMIN_PASSWORD_HASH_INPUT;
if (typeof password !== "string" || typeof encodedHash !== "string") {
  process.stderr.write("Password and encoded hash inputs are required.\n");
  process.exit(1);
}

const [algorithm, cost, blockSize, parallelization, saltValue, hashValue, extra] =
  encodedHash.split("$");
if (
  extra !== undefined ||
  algorithm !== "scrypt" ||
  Number(cost) !== 32_768 ||
  Number(blockSize) !== 8 ||
  Number(parallelization) !== 1
) {
  process.stderr.write("INVALID_FORMAT\n");
  process.exit(1);
}

const salt = Buffer.from(saltValue, "base64url");
const expectedHash = Buffer.from(hashValue, "base64url");
const candidateHash = scryptSync(password, salt, 64, {
  N: 32_768,
  r: 8,
  p: 1,
  maxmem: 64 * 1024 * 1024,
});

if (
  salt.length !== 16 ||
  expectedHash.length !== 64 ||
  !timingSafeEqual(candidateHash, expectedHash)
) {
  process.stderr.write("INVALID_HASH\n");
  process.exit(1);
}

process.stdout.write("VALID_HASH\n");
