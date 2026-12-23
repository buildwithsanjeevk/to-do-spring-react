import { useEffect, useState, type FormEvent } from 'react';
import { Check, Pencil, Plus } from 'lucide-react';
import { toast } from 'sonner';
import Header from '../components/Header';
import { useDebounce } from '../hooks/useDebounce';
import './Todos.css';
import { useTodos } from '../features/todos/useGetTodos';
import { useCreateTodo } from '../features/todos/useCreateTodo';
import { useUpdateTodo } from '../features/todos/useUpdateTodo';
import type {
  CreateTodoRequest,
  Todo,
  TodoPriority,
  TodoStatus,
} from '../features/todos/todo.types';
import Modal from '../components/Modal/Modal';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchCategories } from '../features/category/categorySlice';

const emptyTodoForm = {
  title: '',
  description: '',
  priority: 'MEDIUM' as TodoPriority,
  categoryId: '',
  dueDate: '',
  status: 'PENDING' as TodoStatus,
};

function Todos() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [showTodoModal, setShowTodoModal] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [todoForm, setTodoForm] = useState(emptyTodoForm);

  const debouncedSearch = useDebounce(search, 500);
  const createTodo = useCreateTodo();
  const updateTodo = useUpdateTodo();
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.category.categories);

  const { data, isPending, isError, error, isFetching } = useTodos({
    page,
    size,
    ...(debouncedSearch.trim() ? { search: debouncedSearch.trim() } : {}),
  });

  const todos = data?.content ?? [];

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const closeTodoModal = () => {
    setShowTodoModal(false);
    setSelectedTodo(null);
    setTodoForm(emptyTodoForm);
  };

  const openCreateModal = () => {
    setSelectedTodo(null);
    setTodoForm({
      ...emptyTodoForm,
      categoryId: categories.find((category) => category.active)?.id ?? '',
    });
    setShowTodoModal(true);
  };

  const openEditModal = (todo: Todo) => {
    setSelectedTodo(todo);
    setTodoForm({
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      categoryId: todo.categoryId,
      dueDate: todo.dueDate,
      status: todo.status,
    });
    setShowTodoModal(true);
  };

  const handleTodoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !todoForm.title.trim() ||
      !todoForm.description.trim() ||
      !todoForm.categoryId ||
      !todoForm.dueDate
    ) {
      toast.error('Please fill in all todo fields', {
        toasterId: 'modal',
      });
      return;
    }

    const request = {
      title: todoForm.title.trim(),
      description: todoForm.description.trim(),
      priority: todoForm.priority,
      categoryId: todoForm.categoryId,
      dueDate: todoForm.dueDate,
      status: todoForm.status,
    };

    if (selectedTodo) {
      updateTodo.mutate(
        { id: selectedTodo.id, updateTodoRequest: request },
        {
          onSuccess: () => {
            toast.success('Todo updated');
            closeTodoModal();
          },
          onError: () =>
            toast.error('Failed to update todo', {
              toasterId: 'modal',
            }),
        },
      );
      return;
    }

    const createRequest: CreateTodoRequest = {
      title: request.title,
      description: request.description,
      priority: request.priority,
      categoryId: request.categoryId,
      dueDate: request.dueDate,
    };
    createTodo.mutate(createRequest, {
      onSuccess: () => {
        toast.success('Todo created');
        closeTodoModal();
      },
      onError: () =>
        toast.error('Failed to create todo', {
          toasterId: 'modal',
        }),
    });
  };

  const completeTodo = (todo: Todo) => {
    updateTodo.mutate(
      {
        id: todo.id,
        updateTodoRequest: {
          title: todo.title,
          description: todo.description,
          priority: todo.priority,
          categoryId: todo.categoryId,
          dueDate: todo.dueDate,
          status: 'COMPLETED',
        },
      },
      {
        onSuccess: () => toast.success('Todo marked as completed'),
        onError: () => toast.error('Failed to complete todo'),
      },
    );
  };

  return (
    <div className="todos-page">
      <Header />

      <main className="todos-container">
        <section className="todos-heading">
          <div>
            <h1>My Tasks</h1>
            <p>Manage your daily tasks and stay productive.</p>
          </div>

          <span className="task-count">
            {data?.totalElements ?? 0} Total Tasks
          </span>
        </section>

        <div className="todo-toolbar">
          <button
            type="button"
            className="todo-add-button"
            onClick={openCreateModal}
          >
            <Plus size={18} aria-hidden="true" />
            Add new todo
          </button>
        </div>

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
                    <div className="todo-card-header">
                      <h3>{todo.title}</h3>
                      <div className="todo-card-actions">
                        <button
                          type="button"
                          className="todo-action-button edit"
                          aria-label={`Edit ${todo.title}`}
                          title={`Edit ${todo.title}`}
                          onClick={() => openEditModal(todo)}
                        >
                          <Pencil size={17} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="todo-action-button complete"
                          aria-label={`Mark ${todo.title} as completed`}
                          title={`Mark ${todo.title} as completed`}
                          disabled={
                            todo.status === 'COMPLETED' || updateTodo.isPending
                          }
                          onClick={() => completeTodo(todo)}
                        >
                          <Check size={18} aria-hidden="true" />
                        </button>
                      </div>
                    </div>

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

      <Modal
        open={showTodoModal}
        title={selectedTodo ? 'Edit todo' : 'Add new todo'}
        onClose={closeTodoModal}
      >
        <form
          className="modal-form todo-modal-form"
          onSubmit={handleTodoSubmit}
        >
          <label className="modal-field">
            Title
            <input
              type="text"
              value={todoForm.title}
              onChange={(event) =>
                setTodoForm((current) => ({
                  ...current,
                  title: event.target.value,
                }))
              }
            />
          </label>

          <label className="modal-field">
            Description
            <textarea
              rows={3}
              value={todoForm.description}
              onChange={(event) =>
                setTodoForm((current) => ({
                  ...current,
                  description: event.target.value,
                }))
              }
            />
          </label>

          <label className="modal-field">
            Category
            <select
              value={todoForm.categoryId}
              onChange={(event) =>
                setTodoForm((current) => ({
                  ...current,
                  categoryId: event.target.value,
                }))
              }
            >
              <option value="">Select category</option>
              {categories
                .filter((category) => category.active)
                .map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
            </select>
          </label>

          <div className="todo-modal-row">
            <label className="modal-field">
              Priority
              <select
                value={todoForm.priority}
                onChange={(event) =>
                  setTodoForm((current) => ({
                    ...current,
                    priority: event.target.value as TodoPriority,
                  }))
                }
              >
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
              </select>
            </label>

            <label className="modal-field">
              Due date
              <input
                type="date"
                value={todoForm.dueDate}
                onChange={(event) =>
                  setTodoForm((current) => ({
                    ...current,
                    dueDate: event.target.value,
                  }))
                }
              />
            </label>
          </div>

          {selectedTodo && (
            <label className="modal-field">
              Status
              <select
                value={todoForm.status}
                onChange={(event) =>
                  setTodoForm((current) => ({
                    ...current,
                    status: event.target.value as TodoStatus,
                  }))
                }
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </label>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="modal-button"
              onClick={closeTodoModal}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="modal-button primary"
              disabled={createTodo.isPending || updateTodo.isPending}
            >
              {createTodo.isPending || updateTodo.isPending
                ? 'Saving...'
                : selectedTodo
                  ? 'Update todo'
                  : 'Create todo'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default Todos;
