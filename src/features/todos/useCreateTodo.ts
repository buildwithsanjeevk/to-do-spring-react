import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateTodoRequest } from './todo.types';
import { TodoService } from './todo.service';

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTodoRequest) => TodoService.createTodo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      });
    },
  });
};
