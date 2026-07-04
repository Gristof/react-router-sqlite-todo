import { db } from "../db";
import type { ActionFunctionArgs } from "react-router";

export async function action({ request, params }: ActionFunctionArgs) {
  const id = Number(params.id);

  if (request.method === "PATCH") {
    const { completed } = (await request.json()) as { completed: boolean };
    db.prepare("UPDATE todos SET completed = ? WHERE id = ?").run(
      completed ? 1 : 0,
      id,
    );
    const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(id);
    if (!todo) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(todo);
  }

  if (request.method === "DELETE") {
    db.prepare("DELETE FROM todos WHERE id = ?").run(id);
    return new Response(null, { status: 204 });
  }

  return Response.json({ error: "Method not allowed" }, { status: 405 });
}
