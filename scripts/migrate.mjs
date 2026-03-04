import postgres from "postgres";
import { readFileSync } from "fs";

const sql = postgres(process.env.DATABASE_URL, { prepare: false });

const migrationFile = readFileSync("src/lib/db/migrations/0000_lean_wallflower.sql", "utf-8");
const statements = migrationFile.split("--> statement-breakpoint").map(s => s.trim()).filter(Boolean);

console.log(`Executing ${statements.length} statements...`);

for (const statement of statements) {
  console.log(`  Running: ${statement.substring(0, 60)}...`);
  await sql.unsafe(statement);
}

console.log("Migration complete!");
await sql.end();
