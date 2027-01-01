import { Appearance } from 'react-native';

import { format, subDays } from 'date-fns';

import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

import { wakaApi } from '@/api/waka-api';
import { darkTheme } from '@/theme/dark';
import { lightTheme } from '@/theme/light';
import { getProjectColor } from '@/utilities/project-colors';
import { buildWidgetStatsPayload } from '@/utilities/widget-stats';
import { syncDailyStats } from '@widgets';

import { settingsService } from './settings.service';
import { telemetryService } from './telemetry.service';

const WAKATIME_WIDGET_SYNC_TASK = 'WAKATIME_WIDGET_SYNC';

const resolveWidgetTheme = (
  themeMode: 'light' | 'dark' | 'system',
  accentColor: string,
) => {
  const useDark =
    themeMode === 'system'
      ? Appearance.getColorScheme() === 'dark'
      : themeMode === 'dark';

  const themeColors = useDark ? darkTheme : lightTheme;
  return {
    background: themeColors.colors.background,
    surface: themeColors.colors.surface,
    surfaceSubtle: themeColors.colors.surfaceSubtle,
    border: themeColors.colors.border,
    text: themeColors.colors.text,
    textSecondary: themeColors.colors.textSecondary,
    primary: accentColor,
  };
};

TaskManager.defineTask(WAKATIME_WIDGET_SYNC_TASK, async () => {
  try {
    const now = new Date();
    const todayStr = format(now, 'yyyy-MM-dd');
    const weekStartStr = format(subDays(now, 6), 'yyyy-MM-dd');

    const [settings, statusBarResult, weeklySummaries, stats, goals] =
      await Promise.all([
        settingsService.getSettings(),
        wakaApi.getStatusBarToday().catch(() => null),
        wakaApi.getSummaries(weekStartStr, todayStr).catch(() => null),
        wakaApi.getStats('last_7_days'),
        wakaApi.getGoals().catch(() => null),
      ]);

    const todayData =
      statusBarResult?.data ??
      weeklySummaries?.data?.[weeklySummaries.data.length - 1];

    if (!todayData) {
      return BackgroundTask.BackgroundTaskResult.Success;
    }

    const widgetTheme = resolveWidgetTheme(
      settings.themeMode,
      settings.accentColor,
    );
    const statsForWidget = buildWidgetStatsPayload({
      summary: todayData,
      dailyAverageSeconds: stats.data.daily_average || 0,
      theme: widgetTheme,
      weeklySummaries: weeklySummaries?.data,
      stats: stats.data,
      goals: goals?.data,
      config: settings.widgetConfig,
      resolveProjectColor: getProjectColor,
    });

    await syncDailyStats(statsForWidget);

    return BackgroundTask.BackgroundTaskResult.Success;
  } catch (error) {
    console.error('[BackgroundSync] Task failed:', error);
    telemetryService.captureException(error, {
      area: 'background_widget_sync',
    });
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export const registerBackgroundSync = async (minimumInterval: number = 15) => {
  try {
    const isRegistered = await TaskManager.isTaskRegisteredAsync(
      WAKATIME_WIDGET_SYNC_TASK,
    );
    if (!isRegistered) {
      await BackgroundTask.registerTaskAsync(WAKATIME_WIDGET_SYNC_TASK, {
        minimumInterval,
      });
    }
  } catch (err) {
    console.error('[BackgroundSync] Registration failed:', err);
    telemetryService.captureException(err, {
      area: 'background_sync_registration',
      extra: { minimumInterval },
    });
  }
};
