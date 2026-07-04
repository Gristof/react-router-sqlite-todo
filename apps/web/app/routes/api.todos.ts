import { db } from "../db";
import type { ActionFunctionArgs } from "react-router";

export async function loader() {
  const todos = db.prepare("SELECT * FROM todos ORDER BY id DESC").all();
  return Response.json(todos);
}

export async function action({ request }: ActionFunctionArgs) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const { title } = (await request.json()) as { title: string };
  if (!title?.trim()) return Response.json({ error: "Title is required" }, { status: 400 });

  const result = db.prepare("INSERT INTO todos (title) VALUES (?)").run(
    title.trim(),
  );
  const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(
    Number(result.lastInsertRowid),
  );
  return Response.json(todo, { status: 201 });
}
