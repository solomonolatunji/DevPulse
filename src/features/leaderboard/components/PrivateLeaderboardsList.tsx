import {
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import { Feather } from '@react-native-vector-icons/feather/static';
import { formatDistanceToNow } from 'date-fns';

import { useRouter } from 'expo-router';

import { Card, LeaderboardSkeleton, Typography } from '@/components';
import { useTheme } from '@/hooks';
import type { WakaTimePrivateLeaderboard } from '@/interfaces';
import { usePrivateLeaderboards } from '@/queries';

export function PrivateLeaderboardsList() {
  const { theme } = useTheme();
  const router = useRouter();
  const { data, isLoading, isRefetching, error, refetch } =
    usePrivateLeaderboards();

  const items = data?.data ?? [];

  if (isLoading && items.length === 0) {
    return <LeaderboardSkeleton />;
  }

  const renderItem = ({ item }: { item: WakaTimePrivateLeaderboard }) => {
    const syncedLabel = item.last_synced_at
      ? `Synced ${formatDistanceToNow(new Date(item.last_synced_at), { addSuffix: true })}`
      : item.time_range || 'Private leaderboard';

    return (
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() =>
          router.push({
            pathname: '/leaderboard/[id]',
            params: { id: item.id, name: item.name },
          })
        }
      >
        <Card style={styles.card}>
          <View style={styles.row}>
            <View
              style={[
                styles.iconBox,
                { backgroundColor: theme.colors.primary + '18' },
              ]}
            >
              <Feather name="lock" size={18} color={theme.colors.primary} />
            </View>
            <View style={styles.info}>
              <Typography variant="body" weight="bold" numberOfLines={1}>
                {item.name}
              </Typography>
              <Typography variant="micro" color={theme.colors.textSecondary}>
                {syncedLabel}
              </Typography>
            </View>
            {item.members_count != null ? (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: theme.colors.surfaceHighlight },
                ]}
              >
                <Feather
                  name="users"
                  size={12}
                  color={theme.colors.textSecondary}
                />
                <Typography
                  variant="micro"
                  weight="bold"
                  color={theme.colors.textSecondary}
                >
                  {item.members_count}
                </Typography>
              </View>
            ) : null}
            <Feather
              name="chevron-right"
              size={18}
              color={theme.colors.textTertiary}
            />
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      refreshControl={
        <RefreshControl
          refreshing={isRefetching}
          onRefresh={() => {
            void refetch();
          }}
          tintColor={theme.colors.primary}
          colors={[theme.colors.primary]}
          progressBackgroundColor={theme.colors.surface}
        />
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Feather name="lock" size={44} color={theme.colors.border} />
          <Typography variant="title" weight="semibold">
            {error
              ? 'Unable to Load Private Boards'
              : 'No Private Leaderboards'}
          </Typography>
          <Typography
            variant="caption"
            color={theme.colors.textSecondary}
            style={styles.emptyText}
          >
            {error
              ? 'Make sure you have re-authenticated to grant the read_private_leaderboards scope.'
              : 'Create or join a private leaderboard on WakaTime to track it here.'}
          </Typography>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 16,
    paddingBottom: 100,
    gap: 12,
  },
  card: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
    gap: 10,
  },
  emptyText: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
