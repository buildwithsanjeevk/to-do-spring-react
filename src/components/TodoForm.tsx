import { useState, type SubmitEvent } from 'react';
import './TodoForm.css';

interface TodoFormProps {
  onAddTodo: (title: string) => void;
}

function TodoForm({ onAddTodo }: TodoFormProps) {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    onAddTodo(title.trim());
    setTitle('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="Todo title"
      />

      <button
        type="submit"
        className="todo-form-submit"
        disabled={!title.trim()}
      >
        + Add Task
      </button>
    </form>
  );
}

export default TodoForm;
