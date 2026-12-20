import { useEffect, useState } from 'react';
import Header from '../components/Header';
import TodoForm from '../components/TodoForm';
import type { Todo } from '../types/todo';
import TodoList from '../components/TodoList';

function Todos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('todos');

    return savedTodos
      ? JSON.parse(savedTodos)
      : [
          {
            id: '1',
            title: 'Learn React Components',
            completed: true,
          },
          {
            id: '2',
            title: 'Learn React Props',
            completed: false,
          },
          {
            id: '3',
            title: 'Learn React useState',
            completed: false,
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      title,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id !== id) return todo;

        return { ...todo, completed: !todo.completed };
      }),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <Header />
      <main>
        <h2>My Tasks</h2>
        <TodoForm onAddTodo={addTodo} />

        <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
      </main>
    </div>
  );
}

export default Todos;
