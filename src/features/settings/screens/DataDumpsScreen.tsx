import {
  ActivityIndicator,
  FlatList,
  Linking,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

import { Feather } from '@react-native-vector-icons/feather/static';
import { format } from 'date-fns';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, ScreenHeader, Typography } from '@/components';
import { useTheme } from '@/hooks';
import type { WakaTimeDataDump } from '@/interfaces';
import { useCreateDataDump, useDataDumps } from '@/queries';
import { toastError, toastSuccess } from '@/utilities/toast';

export default function DataDumpsScreen() {
  const { theme } = useTheme();
  const { data, isLoading, isRefetching, refetch } = useDataDumps();
  const createDump = useCreateDataDump();
  const dumps = data?.data ?? [];

  const handleRequestExport = async (type: 'daily' | 'heartbeats') => {
    try {
      await createDump.mutateAsync({ type, email_when_finished: true });
      toastSuccess(
        'Export Started',
        `WakaTime is preparing your ${type} data archive.`,
      );
    } catch (error) {
      toastError(
        'Export Failed',
        error instanceof Error ? error.message : 'Unable to start export.',
      );
    }
  };

  const renderItem = ({ item }: { item: WakaTimeDataDump }) => {
    const createdLabel = item.created_at
      ? format(new Date(item.created_at), 'MMM d, yyyy · HH:mm')
      : item.type;

    return (
      <Card style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.info}>
            <Typography variant="body" weight="bold">
              {item.type.toUpperCase()} EXPORT
            </Typography>
            <Typography variant="micro" color={theme.colors.textSecondary}>
              {createdLabel}
            </Typography>
          </View>
          <View
            style={[
              styles.statusPill,
              {
                backgroundColor: item.has_failed
                  ? theme.colors.error + '20'
                  : item.is_processing
                    ? theme.colors.secondary + '20'
                    : theme.colors.success + '20',
              },
            ]}
          >
            <Typography
              variant="micro"
              weight="bold"
              color={
                item.has_failed
                  ? theme.colors.error
                  : item.is_processing
                    ? theme.colors.secondary
                    : theme.colors.success
              }
            >
              {item.is_processing && item.percent_complete != null
                ? `${Math.round(item.percent_complete)}%`
                : item.status.toUpperCase()}
            </Typography>
          </View>
        </View>
        {item.download_url ? (
          <Button
            variant="secondary"
            size="sm"
            label="Download Archive"
            onPress={() => void Linking.openURL(item.download_url!)}
            style={styles.downloadBtn}
          />
        ) : null}
      </Card>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScreenHeader title="Data Exports" />
      <View style={styles.actions}>
        <Button
          label="Export Daily Summaries"
          size="md"
          loading={createDump.isPending}
          onPress={() => void handleRequestExport('daily')}
          fullWidth
        />
        <Button
          variant="secondary"
          label="Export Raw Heartbeats"
          size="md"
          loading={createDump.isPending}
          onPress={() => void handleRequestExport('heartbeats')}
          fullWidth
        />
      </View>

      {isLoading && dumps.length === 0 ? (
        <View style={styles.loader}>
          <ActivityIndicator color={theme.colors.primary} />
        </View>
      ) : (
        <FlatList
          data={dumps}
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
              <Feather name="download" size={44} color={theme.colors.border} />
              <Typography variant="title" weight="semibold">
                No Exports Yet
              </Typography>
              <Typography
                variant="caption"
                color={theme.colors.textSecondary}
                style={styles.emptyText}
              >
                Request a JSON export archive of your WakaTime history above.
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
  actions: { padding: 16, gap: 10 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  list: { paddingHorizontal: 16, gap: 12, paddingBottom: 40 },
  card: { padding: 16, gap: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  info: { flex: 1, gap: 2 },
  statusPill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  downloadBtn: { alignSelf: 'flex-start' },
  empty: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 32,
    gap: 10,
  },
  emptyText: { textAlign: 'center', lineHeight: 20 },
});
