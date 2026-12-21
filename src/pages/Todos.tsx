import { useEffect, useState } from 'react';
import Header from '../components/Header';
import TodoForm from '../components/TodoForm';
import type { Todo } from '../types/todo';
import TodoList from '../components/TodoList';
import './Todos.css';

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

  const completedCount = todos.filter((todo) => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <div className="todos-page">
      <Header />

      <main className="todos-container">
        <section className="todos-heading">
          <div>
            <h1>My Tasks</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <span className="task-count">
            {todos.length} {todos.length === 1 ? 'Task' : 'Tasks'}
          </span>
        </section>

        <section className="todo-stats">
          <div className="todo-stat-card">
            <span className="stat-label">Total Tasks</span>
            <strong>{todos.length}</strong>
          </div>

          <div className="todo-stat-card pending-stat">
            <span className="stat-label">Pending</span>
            <strong>{pendingCount}</strong>
          </div>

          <div className="todo-stat-card completed-stat">
            <span className="stat-label">Completed</span>
            <strong>{completedCount}</strong>
          </div>
        </section>

        <section className="todo-create-section">
          <div className="section-heading">
            <h2>Add a new task</h2>
            <p>What would you like to accomplish?</p>
          </div>

          <TodoForm onAddTodo={addTodo} />
        </section>

        <section className="todo-list-section">
          <div className="section-heading">
            <h2>All Tasks</h2>
            <p>Your current task list</p>
          </div>

          <TodoList todos={todos} onDelete={deleteTodo} onToggle={toggleTodo} />
        </section>
      </main>
    </div>
  );
}

export default Todos;
