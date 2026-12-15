import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "@/generated/prisma/client";

// Which tables this copy of the client knows about.
const shape = Object.keys(Prisma.ModelName).join(",");

const globalForDb = globalThis as unknown as {
  db?: { client: PrismaClient; shape: string };
};

function create() {
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
}

// Reused across hot reloads so development does not exhaust connections, and
// replaced when a migration adds a table.
const cached = globalForDb.db?.shape === shape ? globalForDb.db : undefined;
const entry = cached ?? { client: create(), shape };
if (process.env.NODE_ENV !== "production") globalForDb.db = entry;

export const db = entry.client;
