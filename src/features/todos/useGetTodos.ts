import { useQuery } from '@tanstack/react-query';
import type { TodoQueryParams } from './todo.types';
import { TodoService } from './todo.service';

export const useTodos = (params: TodoQueryParams) => {
  return useQuery({
    queryKey: ['todos', params],

    queryFn: () => TodoService.getToDos(params),

    placeholderData: (previousData) => previousData,
  });
};
