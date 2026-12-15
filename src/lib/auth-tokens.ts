import "server-only";
import { createHash, randomBytes } from "node:crypto";
import type { TokenType } from "@/generated/prisma/client";
import { db } from "./db";

const hash = (token: string) => createHash("sha256").update(token).digest("hex");

const LIFETIME_MS: Record<TokenType, number> = {
  VERIFY_EMAIL: 24 * 60 * 60 * 1000,
  RESET_PASSWORD: 60 * 60 * 1000,
};

/** Makes a one-time link token. Only its hash is stored. */
export async function createAuthToken(userId: string, type: TokenType) {
  const token = randomBytes(32).toString("base64url");
  await db.authToken.create({
    data: {
      userId,
      type,
      tokenHash: hash(token),
      expiresAt: new Date(Date.now() + LIFETIME_MS[type]),
    },
  });
  return token;
}

/** Uses a token once. Returns the user it belongs to, or null if it is invalid, used or expired. */
export async function consumeAuthToken(token: string, type: TokenType) {
  const tokenHash = hash(token);
  const used = await db.authToken.updateMany({
    where: { tokenHash, type, usedAt: null, expiresAt: { gt: new Date() } },
    data: { usedAt: new Date() },
  });
  if (used.count !== 1) return null;
  const row = await db.authToken.findUnique({ where: { tokenHash }, select: { userId: true } });
  return row?.userId ?? null;
}

/** Whether a token is still usable, without using it. */
export async function isAuthTokenValid(token: string, type: TokenType) {
  const row = await db.authToken.findUnique({
    where: { tokenHash: hash(token) },
    select: { type: true, usedAt: true, expiresAt: true },
  });
  return Boolean(row && row.type === type && !row.usedAt && row.expiresAt > new Date());
}
