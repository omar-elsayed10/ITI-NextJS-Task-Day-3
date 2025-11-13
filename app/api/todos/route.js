import { getAllTodos, createTodo } from "../../../lib/todos";

export async function GET() {
  const todos = await getAllTodos();
  return Response.json(todos);
}

export async function POST(req) {
  const formData = await req.formData();
  const title = formData.get("title");
  const author = formData.get("author");

  if (!title || !author) return new Response("Missing fields", { status: 400 });

  const todo = await createTodo({ title, author });
  return Response.json(todo, { status: 201 });
}
