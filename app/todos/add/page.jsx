// app/todos/add/page.jsx
import { createTodo } from "../../../lib/todos";
import Link from "next/link";
import { redirect } from "next/navigation";
export default async function AddPage() {
  // Server Action inside a server component:
  async function handleAdd(formData) {
    "use server";
    const title = formData.get("title");
    const author = formData.get("author");

    if (!title || !author) {
      // ممكن ترجع رسالة خطأ بطريقة مناسبة
      return;
    }

    await createTodo({ title, author });
    // بعد الإنشاء — نقدر نعمل redirect
    // لكن redirect() من next/navigation غير مسموح داخل server action مباشرة؟
    // الأسهل: نعيد المستخدم للصفحة الرئيسية بالـ headers أو نستخدم form action ثم client-side refresh.
    // هنا هنستخدم إعادة توجيه بسيطة:
    // import { redirect } from "next/navigation";
    // redirect("/todos");
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Add Todo</h1>

      <form
        action={handleAdd}
        className="bg-white p-4 rounded shadow space-y-3"
      >
        <div>
          <label className="block text-sm text-black">Title</label>
          <input name="title" required className="w-full border p-2 rounded border-black text-black" />
        </div>
        <div>
          <label className="block text-sm text-black">Author</label>
          <input name="author" required className="w-full border p-2 rounded border-black text-black" />
        </div>
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-violet-700 rounded hover:bg-violet-800 cursor-pointer">
            Add
          </button>
          <Link href="/todos" className="px-4 py-2 border rounded text-black">
            Back
          </Link>
        </div>
      </form>
    </div>
  );
}
