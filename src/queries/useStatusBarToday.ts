import { useQuery } from '@tanstack/react-query';

import { wakaService } from '@/api/waka-api';

export function useStatusBarToday(enabled: boolean = true) {
  return useQuery({
    queryKey: ['statusBarToday'],
    queryFn: () => wakaService.getStatusBarToday(),
    enabled,
    staleTime: 60 * 1000,
    refetchInterval: 2 * 60 * 1000,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
  });
}
