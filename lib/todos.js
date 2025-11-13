import dbConnect from "./mongoose.js";
import Todo from "../models/Todo";

export async function getAllTodos() {
  await dbConnect();
  return Todo.find({}).sort({ createdAt: -1 }).lean();
}

export async function getTodoById(id) {
  await dbConnect();
  return Todo.findById(id).lean();
}

export async function createTodo({ title, author }) {
  await dbConnect();
  return Todo.create({ title, author });
}

export async function updateTodo(id, { title, author }) {
  await dbConnect();
  return Todo.findByIdAndUpdate(id, { title, author }, { new: true });
}

export async function deleteTodoById(id) {
  await dbConnect();
  return Todo.findByIdAndDelete(id);
}
