import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-violet-400 shadow p-4 mb-6 rounded">
      <div className="flex justify-between items-center">
        <Link href="/" className="font-bold">
          Todos App
        </Link>
        <div className="space-x-3">
          <Link href="/todos" className="px-3 py-1 rounded">
            All Todos
          </Link>
          <Link
            href="/todos/add"
            className="px-3 py-1 rounded bg-violet-950-400 text-black"
          >
            Add Todo
          </Link>
        </div>
      </div>
    </nav>
  );
}
