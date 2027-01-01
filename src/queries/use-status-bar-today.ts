import { useQuery } from '@tanstack/react-query';

import { wakaApi } from '@/api/waka-api';

export function useStatusBarToday(enabled: boolean = true) {
  const query = useQuery({
    queryKey: ['statusBarToday'],
    queryFn: () => wakaApi.getStatusBarToday(),
    enabled,
    staleTime: 60 * 1000,
    refetchInterval: enabled ? 2 * 60 * 1000 : false,
    refetchOnWindowFocus: enabled,
    refetchOnReconnect: enabled,
  });

  return {
    ...query,
    data: enabled ? query.data : undefined,
  };
}
