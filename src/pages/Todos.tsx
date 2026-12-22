import { useState } from 'react';
import Header from '../components/Header';
import { useDebounce } from '../hooks/useDebounce';
import './Todos.css';
import { useTodos } from '../features/todos/useGetTodos';

function Todos() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const debouncedSearch = useDebounce(search, 500);

  const { data, isPending, isError, error, isFetching } = useTodos({
    page,
    size,
    ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
  });

  const todos = data?.content ?? [];

  return (
    <div className="todos-page">
      <Header />

      <main className="todos-container">
        <section className="todos-heading">
          <div>
            <h1>My Tasks</h1>
            <p>Manage your daily tasks and stay productive.</p>
          </div>

          <span>{data?.totalElements ?? 0} Total Tasks</span>
        </section>

        {/* Search */}
        <section className="todo-create-section">
          <input
            type="search"
            placeholder="Search todos by title..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
          />

          {isFetching && <p>Searching / Loading...</p>}
        </section>

        {/* Loading */}
        {isPending && <p>Loading todos...</p>}

        {/* Error */}
        {isError && <p className="form-error">{error.message}</p>}

        {/* Todo list */}
        {!isPending && !isError && (
          <section className="todo-list-section">
            {todos.length === 0 ? (
              <p>No todos found.</p>
            ) : (
              <div className="todo-list">
                {todos.map((todo) => (
                  <div className="todo-card" key={todo.id}>
                    <h3>{todo.title}</h3>

                    <p>{todo.description}</p>

                    <p>Status: {todo.status}</p>

                    <p>Priority: {todo.priority}</p>

                    <p>Due Date: {todo.dueDate}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Pagination */}
        {data && data.totalPages > 0 && (
          <section className="todo-pagination">
            <div>
              <label htmlFor="page-size">Items per page:</label>

              <select
                id="page-size"
                value={size}
                onChange={(event) => {
                  setSize(Number(event.target.value));
                  setPage(0);
                }}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>

            <div>
              <button
                type="button"
                disabled={data.first || isFetching}
                onClick={() => setPage((previous) => previous - 1)}
              >
                Previous
              </button>

              <span>
                Page {data.number + 1} of {data.totalPages}
              </span>

              <button
                type="button"
                disabled={data.last || isFetching}
                onClick={() => setPage((previous) => previous + 1)}
              >
                Next
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default Todos;
