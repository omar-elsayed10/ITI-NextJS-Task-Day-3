"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function TodoDetails({ id }) {
  const router = useRouter();
  const [todo, setTodo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    async function getTodo() {
      const res = await fetch(`/api/todos/${id}`);
      if (res.ok) {
        const data = await res.json();
        setTodo(data);
      } else {
        setTodo(null);
      }
      setLoading(false);
    }
    getTodo();
  }, [id]);

  if (loading) return <p className="text-center">Loading...</p>;
  if (!todo) return <p className="text-center text-gray-500">Todo not found</p>;

  async function handleDelete() {
    const confirmed = confirm("Are you sure you want to delete this todo?");
    if (!confirmed) return;

    const res = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      alert("Deleted successfully!");
      router.push("/todos");
    }
  }

  async function handleEdit(e) {
    e.preventDefault();
    setSaving(true);

    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: todo.title,
        author: todo.author,
      }),
    });

    if (res.ok) {
      alert("Todo updated!");
      router.push("/todos");
    }

    setSaving(false);
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded">
      <h1 className="text-2xl font-bold mb-4">Edit Todo</h1>
      <form onSubmit={handleEdit} className="space-y-4">
        <input
          className="w-full border p-2 rounded"
          value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })}
        />
        <input
          className="w-full border p-2 rounded"
          value={todo.author}
          onChange={(e) => setTodo({ ...todo, author: e.target.value })}
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
      <button
        onClick={handleDelete}
        className="bg-red-500 text-white px-4 py-2 rounded mt-4"
      >
        Delete
      </button>
    </div>
  );
}
