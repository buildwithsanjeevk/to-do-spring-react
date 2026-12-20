import { useState, type SubmitEvent } from "react"

interface TodoFormProps {
    onAddTodo:(title: string) => void
}

function TodoForm({onAddTodo}: TodoFormProps) {
    const [title, setTitle] = useState("")

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!title.trim()) {
            return
        }
        onAddTodo(title.trim())
        setTitle("")
    }

    return(
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter todo title"
            />
            <button type="submit">Add Todo</button>
        </form>
    )
}

export default TodoForm