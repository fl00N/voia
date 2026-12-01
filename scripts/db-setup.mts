import { readdirSync, readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;

if (!url) {
  console.error("DATABASE_URL is missing. Add it to .env.local first.");
  process.exit(1);
}

const sql = neon(url);

const statementsIn = (file: string) =>
  readFileSync(file, "utf8")
    .split(/;\s*$/m)
    .map((statement) => statement.trim())
    .filter(Boolean);

const runFile = async (file: string) => {
  const statements = statementsIn(file);

  for (const statement of statements) {
    await sql.query(statement);
  }

  console.log(`Ran ${file} (${statements.length} statements)`);
};

await runFile("db/schema.sql");

const done = new Set(
  (await sql`select name from schema_migrations`).map((row) => row.name),
);

const migrations = readdirSync("db/migrations")
  .filter((file) => file.endsWith(".sql"))
  .sort();

for (const name of migrations) {
  if (done.has(name)) {
    console.log(`Skipped migration ${name} (already ran)`);
    continue;
  }

  await sql.transaction([
    ...statementsIn(`db/migrations/${name}`).map((statement) =>
      sql.query(statement),
    ),
    sql`insert into schema_migrations (name) values (${name})`,
  ]);

  console.log(`Ran migration ${name}`);
}

await runFile("db/seed.sql");
