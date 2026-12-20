import type { Todo } from "../types/todo"

interface TodoCardsProps {
    todo: Todo
    onToggle:(id: string) => void
    onDelete:(id: string) => void
}

function TodoCard({todo, onDelete, onToggle}: TodoCardsProps) {
    return(
        <div>
            <span
                style={{
                    textDecoration: todo.completed ?'line-through': "none"
                }}
            >
                {todo.title}
            </span>

            <button onClick={() => onToggle(todo.id)}>
                {todo.completed ? "Undo": 'Complete'}
            </button>

            <button onClick={() => onDelete(todo.id)}>
                Delete
            </button>
        </div>
    )
}

export default TodoCard