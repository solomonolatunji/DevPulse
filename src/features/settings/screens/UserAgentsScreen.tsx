import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { Feather } from '@react-native-vector-icons/feather/static';
import { formatDistanceToNow } from 'date-fns';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Card, ScreenHeader, Typography } from '@/components';
import { useTheme } from '@/hooks';
import type { WakaTimeUserAgent } from '@/interfaces';
import { useUserAgents } from '@/queries';

export default function UserAgentsScreen() {
  const { theme } = useTheme();
  const { data, isLoading, isRefetching, error, refetch } = useUserAgents();
  const agents = data?.data ?? [];

  const renderItem = ({ item }: { item: WakaTimeUserAgent }) => {
    const lastSeen = item.last_seen_at
      ? formatDistanceToNow(new Date(item.last_seen_at), { addSuffix: true })
      : 'Never seen';

    return (
      <Card style={styles.card}>
        <View style={styles.row}>
          <View
            style={[
              styles.iconBox,
              { backgroundColor: theme.colors.primary + '15' },
            ]}
          >
            <Feather name="cpu" size={18} color={theme.colors.primary} />
          </View>
          <View style={styles.info}>
            <Typography variant="body" weight="bold" numberOfLines={1}>
              {item.editor || item.value || 'Unknown Plugin'}
            </Typography>
            <Typography variant="micro" color={theme.colors.textSecondary}>
              {[item.os, item.version ? `v${item.version}` : null]
                .filter(Boolean)
                .join(' · ') || 'WakaTime Client'}
            </Typography>
            <Typography variant="micro" color={theme.colors.textTertiary}>
              Last heartbeat: {lastSeen}
            </Typography>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScreenHeader title="IDE Plugins" />
      {isLoading && agents.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={agents}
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
            />
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Feather name="cpu" size={44} color={theme.colors.border} />
              <Typography variant="title" weight="semibold">
                {error ? 'Unable to Load Plugins' : 'No Plugins Detected'}
              </Typography>
              <Typography
                variant="caption"
                color={theme.colors.textSecondary}
                style={styles.emptyText}
              >
                {error
                  ? 'Re-authenticate to grant read_stats.editors permission.'
                  : 'Install a WakaTime plugin in your editor to see health details here.'}
              </Typography>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { padding: 16, gap: 12, paddingBottom: 40 },
  card: { padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, gap: 2 },
  empty: {
    alignItems: 'center',
    paddingVertical: 64,
    paddingHorizontal: 32,
    gap: 10,
  },
  emptyText: { textAlign: 'center', lineHeight: 20 },
});
