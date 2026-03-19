"use client";
import React from "react";
import { observer } from "mobx-react-lite";
import { ITodo, todoStore } from "../stores/todoStore";

interface ITodoItemProps {
  todo: ITodo;
}

const TodoItem = observer(({ todo }: ITodoItemProps) => {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => todoStore.toggleCompleted(todo.id)}
          className="mr-2"
        />
        <span className={todo.completed ? "line-through" : ""}>
          {todo.text}
        </span>
      </div>
      <button
        onClick={() => todoStore.removeTodo(todo.id)}
        className="text-red-500"
      >
        Удалить
      </button>
    </div>
  );
});

const TodoList = observer(() => {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">
        Задачи ({todoStore.completedCount} выполнено)
      </h2>
      {todoStore.todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
});

export default TodoList;
