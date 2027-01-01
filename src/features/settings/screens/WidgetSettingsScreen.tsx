import { useEffect, useState } from 'react';

import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { format, subDays } from 'date-fns';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button, Card, ScreenHeader, Typography } from '@/components';
import { SettingItem } from '@settings/components/SettingItem';
import { useTheme } from '@/hooks';
import { settingsService } from '@/lib';
import {
  useGoals,
  useMetadata,
  useStats,
  useStatusBarToday,
  useSummaries,
} from '@/queries';
import { buildWidgetStatsPayload } from '@/utilities/widget-stats';
import { toastError, toastSuccess } from '@/utilities/toast';
import { getProjectColor } from '@/utilities/project-colors';
import { syncDailyStats } from '@widgets';
import { DEFAULT_WIDGET_CONFIG } from '@widgets/shared/widget.constants';
import type {
  WidgetColorStyle,
  WidgetConfig,
  WidgetPrimaryMetric,
} from '@widgets/shared/widget.interface';

const METRIC_OPTIONS: { key: WidgetPrimaryMetric; label: string }[] = [
  { key: 'today_time', label: 'Today Time' },
  { key: 'goal_progress', label: 'Goal Progress' },
  { key: 'top_project', label: 'Top Project' },
  { key: 'ai_percent', label: 'AI Assisted %' },
];

const STYLE_OPTIONS: { key: WidgetColorStyle; label: string; desc: string }[] =
  [
    {
      key: 'brand_accent',
      label: 'DevPulse Accent',
      desc: 'Uses your selected theme palette and accent color',
    },
    {
      key: 'dynamic_system',
      label: 'Glass / Material You',
      desc: 'iOS Liquid Glass and Android wallpaper-adaptive colors',
    },
  ];

export default function WidgetSettingsScreen() {
  const { theme } = useTheme();
  const { getLanguageColor } = useMetadata();
  const [widgetConfig, setWidgetConfig] = useState<WidgetConfig>(
    DEFAULT_WIDGET_CONFIG,
  );
  const [isSyncing, setIsSyncing] = useState(false);

  const [weekRange] = useState(() => {
    const today = new Date();
    return { start: subDays(today, 6), end: today };
  });

  const { data: statusBarToday } = useStatusBarToday();
  const { data: weeklySummaries } = useSummaries(
    weekRange.start,
    weekRange.end,
  );
  const { data: stats } = useStats('last_7_days');
  const { data: goals } = useGoals();

  useEffect(() => {
    let active = true;
    void settingsService.getSettings().then((savedSettings) => {
      if (active) {
        setWidgetConfig(savedSettings.widgetConfig);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const updateConfig = async (patch: Partial<WidgetConfig>) => {
    const nextConfig = { ...widgetConfig, ...patch };
    setWidgetConfig(nextConfig);
    await settingsService.updateSettings({ widgetConfig: nextConfig });
  };

  const handleSyncNow = async () => {
    setIsSyncing(true);
    try {
      const todaySummary =
        statusBarToday?.data ??
        weeklySummaries?.data?.[weeklySummaries.data.length - 1];

      if (!todaySummary) {
        const todayStr = format(new Date(), 'yyyy-MM-dd');
        toastError(
          'Sync Unavailable',
          `No coding summary found for ${todayStr}.`,
        );
        return;
      }

      const payload = buildWidgetStatsPayload({
        summary: todaySummary,
        dailyAverageSeconds: stats?.data?.daily_average || 0,
        theme: {
          background: theme.colors.background,
          surface: theme.colors.surface,
          surfaceSubtle: theme.colors.surfaceSubtle,
          border: theme.colors.border,
          text: theme.colors.text,
          textSecondary: theme.colors.textSecondary,
          primary: theme.colors.primary,
        },
        weeklySummaries: weeklySummaries?.data,
        stats: stats?.data,
        goals: goals?.data,
        config: widgetConfig,
        resolveLanguageColor: getLanguageColor,
        resolveProjectColor: getProjectColor,
      });

      await syncDailyStats(payload);
      toastSuccess('Widgets Synced', 'Home screen and live surfaces updated.');
    } catch (error) {
      toastError(
        'Sync Failed',
        error instanceof Error ? error.message : 'Unable to sync widgets.',
      );
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      edges={['bottom', 'left', 'right']}
    >
      <ScreenHeader title="Widgets & Live Activity" />
      <ScrollView contentContainerStyle={styles.content}>
        <Typography
          variant="micro"
          weight="bold"
          color={theme.colors.textSecondary}
          style={styles.sectionLabel}
        >
          PRIMARY METRIC
        </Typography>
        <View style={styles.chipGrid}>
          {METRIC_OPTIONS.map((option) => {
            const active = widgetConfig.primaryMetric === option.key;
            return (
              <TouchableOpacity
                key={option.key}
                activeOpacity={0.7}
                onPress={() => void updateConfig({ primaryMetric: option.key })}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active
                      ? theme.colors.primary + '18'
                      : theme.colors.surface,
                    borderColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
              >
                <Typography
                  variant="caption"
                  weight={active ? 'bold' : 'medium'}
                  color={active ? theme.colors.primary : theme.colors.text}
                >
                  {option.label}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>

        <Typography
          variant="micro"
          weight="bold"
          color={theme.colors.textSecondary}
          style={styles.sectionLabel}
        >
          SURFACE STYLE
        </Typography>
        <Card style={styles.card}>
          {STYLE_OPTIONS.map((option) => {
            const active = widgetConfig.colorStyle === option.key;
            return (
              <TouchableOpacity
                key={option.key}
                activeOpacity={0.7}
                onPress={() => void updateConfig({ colorStyle: option.key })}
                style={[
                  styles.styleRow,
                  {
                    borderColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                    backgroundColor: active
                      ? theme.colors.primary + '10'
                      : 'transparent',
                  },
                ]}
              >
                <Typography
                  variant="body"
                  weight="bold"
                  color={active ? theme.colors.primary : theme.colors.text}
                >
                  {option.label}
                </Typography>
                <Typography variant="micro" color={theme.colors.textSecondary}>
                  {option.desc}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </Card>

        <Typography
          variant="micro"
          weight="bold"
          color={theme.colors.textSecondary}
          style={styles.sectionLabel}
        >
          SECTIONS & LIVE SURFACES
        </Typography>
        <Card style={styles.listCard}>
          <SettingItem
            icon="trending-up"
            label="7-Day Trend Chart"
            description="Show rounded bar chart in Medium & Large widgets"
            isSwitch
            switchValue={widgetConfig.showWeeklyTrend}
            onSwitchChange={() =>
              void updateConfig({
                showWeeklyTrend: !widgetConfig.showWeeklyTrend,
              })
            }
          />
          <SettingItem
            icon="pie-chart"
            label="Language Donut"
            description="Show SectorMark breakdown in Large widget"
            isSwitch
            switchValue={widgetConfig.showLanguageChart}
            onSwitchChange={() =>
              void updateConfig({
                showLanguageChart: !widgetConfig.showLanguageChart,
              })
            }
          />
          <SettingItem
            icon="folder"
            label="Top Projects"
            description="Show top 3 active projects today"
            isSwitch
            switchValue={widgetConfig.showProjects}
            onSwitchChange={() =>
              void updateConfig({ showProjects: !widgetConfig.showProjects })
            }
          />
          <SettingItem
            icon="smartphone"
            label="iOS Live Activity"
            description="Show Dynamic Island & Lock Screen live tracker"
            isSwitch
            switchValue={widgetConfig.enableLiveActivity}
            onSwitchChange={() =>
              void updateConfig({
                enableLiveActivity: !widgetConfig.enableLiveActivity,
              })
            }
          />
          <SettingItem
            icon="bell"
            label="Android Ongoing Notification"
            description="Show promoted progress notification with quick actions"
            isSwitch
            switchValue={widgetConfig.enableOngoingNotification}
            onSwitchChange={() =>
              void updateConfig({
                enableOngoingNotification:
                  !widgetConfig.enableOngoingNotification,
              })
            }
          />
        </Card>

        <Button
          label="SYNC WIDGETS NOW"
          size="lg"
          loading={isSyncing}
          onPress={() => void handleSyncNow()}
          fullWidth
          style={styles.syncBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 40, gap: 12 },
  sectionLabel: { marginLeft: 4, marginTop: 8, letterSpacing: 0.7 },
  chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  card: { padding: 12, gap: 10 },
  styleRow: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 2,
  },
  listCard: { padding: 0, overflow: 'hidden' },
  syncBtn: { marginTop: 12 },
});
