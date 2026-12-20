import type { Todo } from "../types/todo";
import TodoCard from "./TodoCard";

interface TodoListProps {
    todos: Todo[]
    onToggle: (id: string) => void
    onDelete: (id: string) => void
}

function TodoList({todos, onDelete, onToggle}: TodoListProps) {
    if (todos.length === 0) {
        return <p>No Todos found. Add your first task!</p>
    }
    return(
        <div>
            {todos.map((todo) => (
                <TodoCard
                    key={todo.id}
                    todo={todo}
                    onDelete={onDelete}
                    onToggle={onToggle}
                />
            ))}
        </div>
    )
}

export default TodoList

