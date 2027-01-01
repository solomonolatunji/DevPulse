import { useMemo } from 'react';

import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { Feather } from '@react-native-vector-icons/feather/static';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLocalSearchParams } from 'expo-router';

import { LeaderboardSkeleton, ScreenHeader, Typography } from '@/components';
import { useTheme } from '@/hooks';
import type { LeaderboardUser } from '@/interfaces';
import { usePrivateLeaderboard, useUser } from '@/queries';

import { LeaderboardItem } from '../components/LeaderboardItem';
import { TopThreePodium } from '../components/TopThreePodium';

type DetailRow =
  | { type: 'podium'; key: 'podium' }
  | { type: 'leader'; key: string; user: LeaderboardUser };

export default function PrivateLeaderboardDetailScreen() {
  const { id, name } = useLocalSearchParams<{ id: string; name?: string }>();
  const { theme } = useTheme();
  const { data: user } = useUser();
  const {
    data,
    isLoading,
    isRefetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    error,
    refetch,
  } = usePrivateLeaderboard(id);

  const leaders = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data],
  );
  const topThree = useMemo(() => leaders.slice(0, 3), [leaders]);
  const listData = useMemo<DetailRow[]>(() => {
    const rows: DetailRow[] = [];
    if (topThree.length > 0) {
      rows.push({ type: 'podium', key: 'podium' });
    }
    for (const leader of leaders.slice(3)) {
      rows.push({ type: 'leader', key: leader.user.id, user: leader });
    }
    return rows;
  }, [leaders, topThree]);

  const currentUserId = user?.data.id;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScreenHeader title={name || 'Private Leaderboard'} />
      {isLoading && leaders.length === 0 ? (
        <LeaderboardSkeleton />
      ) : (
        <FlatList
          data={listData}
          keyExtractor={(item) => item.key}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) =>
            item.type === 'podium' ? (
              <TopThreePodium users={topThree} boardType="time" />
            ) : (
              <LeaderboardItem
                item={item.user}
                highlight={item.user.user.id === currentUserId}
                boardType="time"
              />
            )
          }
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) {
              void fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footer}>
                <ActivityIndicator color={theme.colors.primary} />
              </View>
            ) : undefined
          }
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={() => {
                void refetch();
              }}
              tintColor={theme.colors.primary}
            />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Feather
                name={error ? 'lock' : 'users'}
                size={44}
                color={theme.colors.border}
              />
              <Typography variant="title" weight="semibold">
                {error ? 'Unable to Load Leaderboard' : 'No Ranked Members Yet'}
              </Typography>
              {error ? (
                <Typography
                  variant="caption"
                  color={theme.colors.textSecondary}
                  style={styles.emptyText}
                >
                  Re-authenticate to ensure the read_private_leaderboards scope
                  is granted, or try refreshing.
                </Typography>
              ) : null}
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { paddingBottom: 40 },
  footer: { paddingVertical: 16, alignItems: 'center' },
  empty: {
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
    gap: 12,
  },
  emptyText: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
