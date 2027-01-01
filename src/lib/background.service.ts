import { Appearance } from 'react-native';

import { format } from 'date-fns';

import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';

import { wakaService } from '@/api/waka-api';
import { darkTheme } from '@/theme/dark';
import { lightTheme } from '@/theme/light';
import { buildWidgetStatsFromSummary } from '@/utilities/widgetStats';
import { syncDailyStats } from '@widgets';

import { settingsService } from './settings.service';
import { telemetryService } from './telemetry.service';

const WAKATIME_WIDGET_SYNC_TASK = 'WAKATIME_WIDGET_SYNC';

const resolveWidgetTheme = async () => {
  const settings = await settingsService.getSettings();
  const { themeMode, accentColor } = settings;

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
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    const [statusBarResult, stats] = await Promise.all([
      wakaService.getStatusBarToday().catch(() => null),
      wakaService.getStats('last_7_days'),
    ]);

    const todayData =
      statusBarResult?.data ??
      (await wakaService.getSummaries(todayStr, todayStr)).data[0];

    if (!todayData) {
      return BackgroundTask.BackgroundTaskResult.Success;
    }

    const widgetTheme = await resolveWidgetTheme();
    const statsForWidget = buildWidgetStatsFromSummary(
      todayData,
      stats.data.daily_average || 0,
      widgetTheme,
    );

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
