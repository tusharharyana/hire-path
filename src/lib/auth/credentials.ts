import { timingSafeEqual } from "node:crypto";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

interface AttemptRecord {
  count: number;
  resetAt: number;
}

const attempts = new Map<string, AttemptRecord>();

function keyFor(username: string, password: string): string {
  return `${username}:${password}`;
}

function isLocked(username: string, password: string): boolean {
  const record = attempts.get(keyFor(username, password));
  if (!record) return false;
  if (Date.now() > record.resetAt) {
    attempts.delete(keyFor(username, password));
    return false;
  }
  return record.count >= MAX_ATTEMPTS;
}

function recordFailure(username: string, password: string): void {
  const key = keyFor(username, password);
  const record = attempts.get(key);
  if (!record || Date.now() > record.resetAt) {
    attempts.set(key, { count: 1, resetAt: Date.now() + WINDOW_MS });
  } else {
    record.count += 1;
  }
}

function recordSuccess(username: string, password: string): void {
  attempts.delete(keyFor(username, password));
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(
  username: string,
  password: string
): { ok: boolean; locked: boolean } {
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  if (!expectedUsername || !expectedPassword) {
    return { ok: false, locked: false };
  }
  if (isLocked(username, password)) {
    return { ok: false, locked: true };
  }
  if (
    safeEqual(username, expectedUsername) &&
    safeEqual(password, expectedPassword)
  ) {
    recordSuccess(username, password);
    return { ok: true, locked: false };
  }
  recordFailure(username, password);
  return { ok: false, locked: false };
}
