import { apiClient } from '../../api/axios';
import type {
  CreateTodoRequest,
  Todo,
  TodoQueryParams,
  TodoResponse,
  UpdateTodoRequest,
} from './todo.types';

export const TodoService = {
  getTodoById: async (id: string): Promise<Todo> => {
    const { data } = await apiClient.get<Todo>(`/todos/${id}`);

    return data;
  },

  createTodo: async (createTodoRequest: CreateTodoRequest): Promise<Todo> => {
    const { data } = await apiClient.post<Todo>(`/todos`, createTodoRequest);

    return data;
  },

  updateTodo: async (
    id: string,
    updateTodoRequest: UpdateTodoRequest,
  ): Promise<Todo> => {
    const { data } = await apiClient.put<Todo>(
      `/todos/${id}`,
      updateTodoRequest,
    );

    return data;
  },

  deleteTodo: async (id: string): Promise<void> => {
    apiClient.delete<void>(`/todos/${id}`);
  },

  getToDos: async (params: TodoQueryParams): Promise<TodoResponse> => {
    const { data } = await apiClient.get<TodoResponse>(`/todos`, { params });

    return data;
  },
};
