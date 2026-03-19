import { action, computed, makeObservable, observable } from "mobx";

export interface ITodo {
  id: number;
  text: string;
  completed: boolean;
}

class TodoStore {
  todos: ITodo[] = [];

  constructor() {
    makeObservable(this, {
      todos: observable,
      addTodo: action,
      removeTodo: action,
      toggleCompleted: action,
      completedCount: computed,
    });
  }

  addTodo(text: string) {
    this.todos.push({ id: Date.now(), text, completed: false });
  }
  removeTodo(id: number) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
  toggleCompleted(id: number) {
    const todo = this.todos.find((todo) => todo.id === id);
    if (todo) todo.completed = !todo.completed;
  }
  get completedCount() {
    return this.todos.filter((todo) => todo.completed).length;
  }
}

export const todoStore = new TodoStore();
