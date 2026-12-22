import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UpdateTodoRequest } from './todo.types';
import { TodoService } from './todo.service';

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      updateTodoRequest,
    }: {
      id: string;
      updateTodoRequest: UpdateTodoRequest;
    }) => TodoService.updateTodo(id, updateTodoRequest),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos'],
      });
    },
  });
};
