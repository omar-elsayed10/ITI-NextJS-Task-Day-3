import TodoDetails from "./TodoDetails";

export default async function Page({ params }) {
  const { id } = await params;

  if (!id) {
    return <p className="text-center text-red-500">Invalid Todo ID</p>;
  }

  return <TodoDetails id={id} />;
}
