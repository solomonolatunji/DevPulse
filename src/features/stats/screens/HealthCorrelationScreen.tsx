import { useMemo, useState } from 'react';

import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { Feather } from '@react-native-vector-icons/feather/static';
import { format, subDays } from 'date-fns';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, ScreenHeader, Typography } from '@/components';
import { useTheme } from '@/hooks';
import { useConnectHealth, useHealthMetrics, useSummaries } from '@/queries';
import {
  computePearsonCorrelation,
  describeCorrelation,
  type PairedCodingHealthDay,
} from '@/utilities/correlation';
import { toastError, toastSuccess } from '@/utilities/toast';

const DAY_WINDOW = 7;

export default function HealthCorrelationScreen() {
  const { theme } = useTheme();
  const [dateRange] = useState(() => {
    const today = new Date();
    return { start: subDays(today, DAY_WINDOW - 1), end: today };
  });

  const {
    data: healthData,
    isLoading: healthLoading,
    isRefetching,
    refetch,
  } = useHealthMetrics(DAY_WINDOW);
  const { data: summaries } = useSummaries(dateRange.start, dateRange.end);
  const connectHealth = useConnectHealth(DAY_WINDOW);

  const pairedDays = useMemo<PairedCodingHealthDay[]>(() => {
    const healthDays = healthData?.days ?? [];
    const summaryMap = new Map<string, number>();

    for (const day of summaries?.data ?? []) {
      summaryMap.set(
        day.range.date,
        Number(((day.grand_total?.total_seconds || 0) / 3600).toFixed(2)),
      );
    }

    return healthDays.map((metric) => ({
      date: metric.date,
      codingHours: summaryMap.get(metric.date) ?? 0,
      steps: metric.steps,
      sleepHours: metric.sleepHours,
    }));
  }, [healthData, summaries]);

  const sleepCorrelation = useMemo(() => {
    const valid = pairedDays.filter(
      (day) => day.codingHours > 0 && day.sleepHours > 0,
    );
    return computePearsonCorrelation(
      valid.map((day) => day.codingHours),
      valid.map((day) => day.sleepHours),
    );
  }, [pairedDays]);

  const stepsCorrelation = useMemo(() => {
    const valid = pairedDays.filter(
      (day) => day.codingHours > 0 && day.steps > 0,
    );
    return computePearsonCorrelation(
      valid.map((day) => day.codingHours),
      valid.map((day) => day.steps),
    );
  }, [pairedDays]);

  const handleConnect = async () => {
    try {
      const result = await connectHealth.mutateAsync();
      if (result.authorized) {
        toastSuccess('Connected', `Synced with ${result.platformLabel}.`);
      } else {
        toastError(
          'Unavailable',
          result.note || `Could not connect to ${result.platformLabel}.`,
        );
      }
    } catch (error) {
      toastError(
        'Connection Failed',
        error instanceof Error
          ? error.message
          : 'Unable to connect health data.',
      );
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['left', 'right']}
    >
      <ScreenHeader title="Health & Coding" />
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              void refetch();
            }}
            tintColor={theme.colors.primary}
          />
        }
      >
        <Card style={styles.noteCard}>
          <View style={styles.noteRow}>
            <Feather name="heart" size={18} color={theme.colors.primary} />
            <Typography
              variant="caption"
              color={theme.colors.textSecondary}
              style={styles.noteText}
            >
              Correlates your last 7 days of WakaTime coding against{' '}
              {healthData?.platformLabel || 'Apple Health / Health Connect'}{' '}
              sleep duration and daily steps.
            </Typography>
          </View>
          <Typography variant="micro" color={theme.colors.textTertiary}>
            Note: OS-level Screen Time requires restricted Apple/Android
            entitlements, so DevPulse uses read-only wellness metrics instead.
          </Typography>
          <Button
            label={
              healthData?.authorized
                ? `Refresh ${healthData.platformLabel}`
                : `Connect ${healthData?.platformLabel || 'Device Health'}`
            }
            size="md"
            loading={connectHealth.isPending}
            onPress={() => void handleConnect()}
            fullWidth
          />
        </Card>

        {healthLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator color={theme.colors.primary} />
          </View>
        ) : (
          <>
            <View style={styles.grid}>
              <Card style={styles.statCard}>
                <Typography
                  variant="micro"
                  weight="bold"
                  color={theme.colors.textSecondary}
                >
                  SLEEP LINK
                </Typography>
                <Typography variant="headline" weight="bold">
                  {sleepCorrelation !== null ? `${sleepCorrelation}` : '—'}
                </Typography>
                <Typography variant="micro" color={theme.colors.textSecondary}>
                  {describeCorrelation(sleepCorrelation, 'sleep')}
                </Typography>
              </Card>

              <Card style={styles.statCard}>
                <Typography
                  variant="micro"
                  weight="bold"
                  color={theme.colors.textSecondary}
                >
                  STEPS LINK
                </Typography>
                <Typography variant="headline" weight="bold">
                  {stepsCorrelation !== null ? `${stepsCorrelation}` : '—'}
                </Typography>
                <Typography variant="micro" color={theme.colors.textSecondary}>
                  {describeCorrelation(stepsCorrelation, 'steps')}
                </Typography>
              </Card>
            </View>

            {pairedDays.length > 0 ? (
              <Card style={styles.tableCard}>
                <Typography
                  variant="micro"
                  weight="bold"
                  color={theme.colors.textSecondary}
                  style={styles.sectionTitle}
                >
                  LAST 7 DAYS
                </Typography>
                {pairedDays.map((day) => (
                  <View
                    key={day.date}
                    style={[
                      styles.dayRow,
                      { borderBottomColor: theme.colors.border },
                    ]}
                  >
                    <Typography
                      variant="caption"
                      weight="bold"
                      style={styles.dayLabel}
                    >
                      {format(new Date(day.date), 'EEE d')}
                    </Typography>
                    <Typography variant="caption" color={theme.colors.primary}>
                      {day.codingHours.toFixed(1)}h code
                    </Typography>
                    <Typography
                      variant="caption"
                      color={theme.colors.textSecondary}
                    >
                      {day.sleepHours.toFixed(1)}h sleep
                    </Typography>
                    <Typography
                      variant="caption"
                      color={theme.colors.textSecondary}
                    >
                      {day.steps.toLocaleString()}
                    </Typography>
                  </View>
                ))}
              </Card>
            ) : (
              <Card style={styles.emptyCard}>
                <Feather
                  name="activity"
                  size={32}
                  color={theme.colors.border}
                />
                <Typography variant="body" weight="semibold">
                  No Health Data Yet
                </Typography>
                <Typography
                  variant="caption"
                  color={theme.colors.textSecondary}
                  style={styles.emptyText}
                >
                  {healthData?.note ||
                    'Connect device health above on an EAS dev build to see your 7-day correlation.'}
                </Typography>
              </Card>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  noteCard: { padding: 16, gap: 10 },
  noteRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  noteText: { flex: 1, lineHeight: 18 },
  loader: { paddingVertical: 40, alignItems: 'center' },
  grid: { flexDirection: 'row', gap: 12 },
  statCard: { flex: 1, padding: 16, gap: 6 },
  tableCard: { padding: 16, gap: 4 },
  sectionTitle: { marginBottom: 6, letterSpacing: 0.6 },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  dayLabel: { width: 52 },
  emptyCard: { padding: 28, alignItems: 'center', gap: 8 },
  emptyText: { textAlign: 'center', lineHeight: 19 },
});
