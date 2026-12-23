export type TodoStatus = 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';

export type TodoPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface TodoResponse {
  content: Todo[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}

export interface TodoQueryParams {
  page: number;
  size: number;
  search?: string;
}
export interface Todo {
  id: string;
  title: string;
  description: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate: string;
  categoryId: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateTodoRequest {
  title: string;
  description: string;
  priority: TodoPriority;
  categoryId: string;
  dueDate: string;
}

export interface UpdateTodoRequest {
  title: string;
  description: string;
  priority: TodoPriority;
  categoryId: string;
  dueDate: string;
  status?: TodoStatus;
}
