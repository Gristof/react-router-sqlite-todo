import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";

export const databasePath = resolve(
  process.env.SQLITE_DATABASE_PATH ?? "data/app.db",
);

mkdirSync(dirname(databasePath), { recursive: true });

export const db = new DatabaseSync(databasePath, {
  enableForeignKeyConstraints: true,
});

db.exec("PRAGMA journal_mode = WAL");

export function getDatabaseInfo() {
  return db
    .prepare("select sqlite_version() as sqliteVersion")
    .get() as { sqliteVersion: string };
}

export function createTables() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    )
  `);
}

createTables();
