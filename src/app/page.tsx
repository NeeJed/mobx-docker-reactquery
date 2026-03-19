import AddTodoForm from "./components/AddTodoForm";
import TodoList from "./components/TodoList";

export default function Home() {
  return (
    <main className="flex flex-col items-center">
      <h1 className="text-3xl text-orange-300 mt-3">
        Todo App (MobX, Docker, Tanstack React Query)
      </h1>
      <section className="flex flex-col mt-6">
        <AddTodoForm />
        <TodoList />
      </section>
    </main>
  );
}
