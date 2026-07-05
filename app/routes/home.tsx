import { useState } from "react";
import type { Route } from "./+types/home";
import { db } from "../db";

interface Todo {
  id: number;
  title: string;
  completed: number;
  created_at: string;
}

export async function loader(): Promise<Todo[]> {
  const todos = db.prepare("SELECT * FROM todos ORDER BY id DESC").all();
  return todos as unknown as Todo[];
}

export function meta() {
  return [
    { title: "Todos" },
    { name: "description", content: "Simple todo app" },
  ];
}

export default function Home({ loaderData }: Route.ComponentProps) {
  const [todos, setTodos] = useState<Todo[]>(loaderData);
  const [title, setTitle] = useState("");

  async function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim() }),
    });
    if (!res.ok) return;

    const todo: Todo = await res.json();
    setTodos((prev) => [todo, ...prev]);
    setTitle("");
  }

  async function toggleTodo(todo: Todo) {
    const res = await fetch(`/api/todos/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    if (!res.ok) return;

    const updated: Todo = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  }

  async function deleteTodo(id: number) {
    const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
    if (!res.ok) return;

    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="max-w-lg mx-auto mt-16 p-6">
      <h1 className="text-3xl font-bold mb-8">Todos</h1>

      <form onSubmit={addTodo} className="flex gap-2 mb-8">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Add
        </button>
      </form>

      {todos.length === 0 ? (
        <p className="text-gray-400 text-center py-12">
          No todos yet. Add one above!
        </p>
      ) : (
        <ul className="space-y-2">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-lg"
            >
              <input
                type="checkbox"
                checked={!!todo.completed}
                onChange={() => toggleTodo(todo)}
                className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <span
                className={`flex-1 ${todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-900 dark:text-gray-400"
                  }`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-sm text-red-500 hover:text-red-700 transition-colors"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
