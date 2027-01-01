import { useInfiniteQuery, useQuery } from '@tanstack/react-query';

import { wakaApi } from '@/api/waka-api';
import type { WakaTimePrivateLeaderboard } from '@/interfaces';

const fetchAllPrivateLeaderboards = async () => {
  const firstPage = await wakaApi.getPrivateLeaderboards(1);
  const totalPages = firstPage.total_pages ?? 1;
  const boards: WakaTimePrivateLeaderboard[] = [...(firstPage.data ?? [])];

  if (totalPages > 1) {
    const pageRequests = Array.from({ length: totalPages - 1 }, (_, index) =>
      wakaApi.getPrivateLeaderboards(index + 2),
    );
    const remainingPages = await Promise.all(pageRequests);
    for (const page of remainingPages) {
      boards.push(...(page.data ?? []));
    }
  }

  return {
    ...firstPage,
    data: boards,
  };
};

export function usePrivateLeaderboards(enabled: boolean = true) {
  return useQuery({
    queryKey: ['privateLeaderboards'],
    queryFn: fetchAllPrivateLeaderboards,
    enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
}

export function usePrivateLeaderboard(id: string | undefined) {
  return useInfiniteQuery({
    queryKey: ['privateLeaderboard', id],
    queryFn: ({ pageParam = 1 }) =>
      wakaApi.getPrivateLeaderboard(id!, pageParam),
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
