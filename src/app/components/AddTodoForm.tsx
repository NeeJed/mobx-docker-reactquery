"use client";
import { observer } from "mobx-react-lite";
import React, { useState } from "react";
import { todoStore } from "../stores/todoStore";

const AddTodoForm = observer(() => {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      todoStore.addTodo(text);
      setText("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Добавить задачу"
        className="border p-2 mr-2"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Добавить
      </button>
    </form>
  );
});

export default AddTodoForm;
