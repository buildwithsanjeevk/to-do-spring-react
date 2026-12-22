import { useEffect, useState } from 'react';
import Header from '../components/Header';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import type { Todo } from '../types/todo';
import { useCreateTodo } from '../features/todos/useCreateTodo';
import { useUpdateTodo } from '../features/todos/useUpdateTodo';
import { useDeleteTodo } from '../features/todos/useDeleteTodo';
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

  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    console.log(title);
    // const newTodo: Todo = {
    //   id: crypto.randomUUID(),
    //   title,
    //   completed: false,
    // };

    // setTodos((previousTodos) => [...previousTodos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Temporary API test for Stage 3 - Module 1
  const handleCreateTodo = () => {
    createTodo.mutate({
      title: 'Learn TanStack Query',
      description: 'Understand useMutation',
      priority: 'HIGH',
      categoryId: 'e19902ae-147e-4982-a116-0f61aa18dbcd',
      dueDate: '2026-12-25',
    });
  };

  const handleUpdateTodo = () => {
    updateTodo.mutate({
      id: 'a2797ba4-2b52-41ad-96a4-d9d1416a4082',
      updateTodoRequest: {
        title: '11 Update Status by Query 123',
        description: 'Hello',
        priority: 'LOW',
        dueDate: '2026-12-21',
        categoryId: 'e19902ae-147e-4982-a116-0f61aa18dbcd',
      },
    });
  };

  const handleDeleteTodo = () => {
    deleteTodo.mutate('a2797ba4-2b52-41ad-96a4-d9d1416a4082');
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
            <p>Manage your daily tasks and stay productive.</p>
          </div>

          <span>{todos.length} Total Tasks</span>
        </section>

        <section className="todo-stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <p>{todos.length}</p>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <p>{pendingCount}</p>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <p>{completedCount}</p>
          </div>
        </section>

        <section className="todo-create-section">
          <TodoForm onAddTodo={addTodo} />
        </section>

        {/* Temporary API testing section */}
        <section className="todo-create-section">
          <h3>TanStack Query - Create Todo API Test</h3>

          <button
            type="button"
            onClick={handleCreateTodo}
            disabled={createTodo.isPending}
          >
            {createTodo.isPending ? 'Creating Todo...' : 'Test Create Todo API'}
          </button>

          <button
            type="button"
            onClick={handleUpdateTodo}
            disabled={updateTodo.isPending}
          >
            {updateTodo.isPending ? 'Updating...' : 'Test Update Todo'}
          </button>
          <button
            type="button"
            onClick={handleDeleteTodo}
            disabled={deleteTodo.isPending}
          >
            {deleteTodo.isPending ? 'Deleting ...' : 'Test Delete Todo'}
          </button>

          {deleteTodo.isError && <p>{deleteTodo.error.message}</p>}
          {deleteTodo.isSuccess && <p>Todo deleted successfully</p>}

          {createTodo.isError && (
            <p className="form-error">{createTodo.error.message}</p>
          )}

          {createTodo.isSuccess && <p>Todo created successfully in backend!</p>}
        </section>

        <section className="todo-list-section">
          <TodoList todos={todos} onDelete={() => {}} onToggle={toggleTodo} />
        </section>
      </main>
    </div>
  );
}

export default Todos;
