import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import { wakaService } from '@/api/waka-api';

export function usePrivateLeaderboards(enabled: boolean = true) {
  return useQuery({
    queryKey: ['privateLeaderboards'],
    queryFn: () => wakaService.getPrivateLeaderboards(),
    enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function usePrivateLeaderboard(id: string | undefined) {
  return useInfiniteQuery({
    queryKey: ['privateLeaderboard', id],
    queryFn: ({ pageParam = 1 }) =>
      wakaService.getPrivateLeaderboard(id!, pageParam),
    enabled: Boolean(id),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}
