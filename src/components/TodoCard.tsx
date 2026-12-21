import type { Todo } from '../types/todo';
import './TodoCard.css';

interface TodoCardsProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TodoCard({ todo, onDelete, onToggle }: TodoCardsProps) {
  return (
    <div className={`todo-card ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-card-content">
        <div className="todo-card-title-row">
          <span className={`todo-status-dot ${todo.completed ? 'done' : ''}`} />

          <h3 className="todo-card-title">{todo.title}</h3>
        </div>

        <span
          className={`todo-status-badge ${todo.completed ? 'done' : 'pending'}`}
        >
          {todo.completed ? 'Completed' : 'Pending'}
        </span>
      </div>

      <div className="todo-card-actions">
        <button className="btn-complete" onClick={() => onToggle(todo.id)}>
          {todo.completed ? 'Undo' : 'Complete'}
        </button>

        <button className="btn-delete" onClick={() => onDelete(todo.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoCard;
