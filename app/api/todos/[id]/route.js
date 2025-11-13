import { getTodoById, updateTodo, deleteTodoById } from "../../../../lib/todos";

export async function GET(req, { params }) {
  const { id } = await params;
  const todo = await getTodoById(id);
  if (!todo) return new Response("Not Found", { status: 404 });
  return Response.json(todo);
}

export async function PUT(req, { params }) {
  const { id } = await params;
  const data = await req.json();
  const updated = await updateTodo(id, data);
  return Response.json(updated);
}
export async function DELETE(req, { params }) {
  const { id } = await params;
  await deleteTodoById(id);
  return new Response("Deleted", { status: 200 });
}
