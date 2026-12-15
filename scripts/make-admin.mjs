// Usage: npm run admin:make -- someone@example.com
// Makes an existing account an administrator. Register on the website first.
import { existsSync } from "node:fs";
import pg from "pg";

if (existsSync(".env")) process.loadEnvFile(".env");

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Usage: npm run admin:make -- email@example.com");
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
const result = await client.query(
  `UPDATE "User" SET "role" = 'ADMIN' WHERE "email" = $1`,
  [email],
);
await client.end();

console.log(
  result.rowCount
    ? `${email} is now an administrator.`
    : `No account found for ${email}. Register on the website first.`,
);
