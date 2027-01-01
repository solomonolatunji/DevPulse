import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { healthService } from '@/lib/health.service';

export function useHealthMetrics(dayCount: number = 7) {
  return useQuery({
    queryKey: ['healthMetrics', dayCount],
    queryFn: () => healthService.fetchRecentMetrics(dayCount, false),
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export function useConnectHealth(dayCount: number = 7) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => healthService.fetchRecentMetrics(dayCount, true),
    onSuccess: (result) => {
      queryClient.setQueryData(['healthMetrics', dayCount], result);
    },
  });
}
