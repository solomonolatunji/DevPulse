import { useMutation, useQueryClient } from '@tanstack/react-query';

import { wakaApi } from '@/api';
import { WakaTimeGoal } from '@/interfaces';

export function useGoalMutation() {
  const queryClient = useQueryClient();

  const createGoal = useMutation({
    mutationFn: (data: Partial<WakaTimeGoal>) => wakaApi.createGoal(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const updateGoal = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<WakaTimeGoal> }) =>
      wakaApi.updateGoal(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  const deleteGoal = useMutation({
    mutationFn: (id: string) => wakaApi.deleteGoal(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['goals'] });
    },
  });

  return {
    // Actions
    createGoal,
    updateGoal,
    deleteGoal,
  };
}
