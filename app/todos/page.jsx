"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function TodosPage() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTodos() {
      const res = await fetch("/api/todos");
      if (res.ok) {
        const data = await res.json();
        setTodos(data);
      }
      setLoading(false);
    }
    fetchTodos();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">All Todos</h1>

      {todos.length === 0 ? (
        <div className="p-6 bg-white rounded shadow text-center text-black">
          <p>Not found yet</p>
          <Link
            href="/todos/add"
            className="inline-block mt-3 px-4 py-2 bg-yellow-400 rounded"
          >
            Add first todo
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li
              key={todo._id}
              className="bg-white p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <div className="font-semibold text-black">{todo.title}</div>
                <div className="text-sm text-gray-500 text-black">
                  by {todo.author}
                </div>
              </div>
              <div className="space-x-2">
                <Link
                  href={`/todos/${todo._id}`}
                  className="px-3 py-1 border rounded border-fuchsia-600 text-black hover:bg-gray-50"
                >
                  View / Edit
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
