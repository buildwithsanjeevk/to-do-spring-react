import { apiClient } from '../../api/axios';
import type { CreateTodoRequest, Todo } from './todo.types';

export const TodoService = {
  getTodoById: async (id: string): Promise<Todo> => {
    const { data } = await apiClient.get<Todo>(`/todos/${id}`);

    return data;
  },

  createTodo: async (createTodoRequest: CreateTodoRequest): Promise<Todo> => {
    const { data } = await apiClient.post<Todo>(`/todos`, createTodoRequest);

    return data;
  },
};
