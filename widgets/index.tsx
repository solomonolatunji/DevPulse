'use no memo';

import { Platform } from 'react-native';

import { updateAndroidWidget } from '@use-voltra/android-client';
import {
  endAllLiveActivities,
  startLiveActivity,
  updateWidget,
} from '@use-voltra/ios-client';

import { androidNotificationService } from '@/lib/android-notification.service';

import { buildAndroidWidgetVariants } from './android/DailyStatsWidgetAndroid';
import { buildIOSWidgetVariants } from './ios/DailyStatsWidgetIOS';
import { buildLiveActivityVariantsIOS } from './ios/LiveActivityIOS';
import {
  ACTIVITY_NAME,
  DEEP_LINKS,
  WIDGET_ID,
} from './shared/widget.constants';
import type { WidgetStatsData } from './shared/widget.interface';

export type {
  WidgetColorStyle,
  WidgetConfig,
  WidgetDailyPoint,
  WidgetGoalSummary,
  WidgetLanguageItem,
  WidgetPrimaryMetric,
  WidgetProjectItem,
  WidgetStatsData,
  WidgetThemeColors,
} from './shared/widget.interface';
export type StatsData = WidgetStatsData;

export const syncDailyStats = async (stats: WidgetStatsData) => {
  try {
    if (Platform.OS === 'android') {
      await updateAndroidWidget(WIDGET_ID, buildAndroidWidgetVariants(stats));

      if (stats.config?.enableOngoingNotification ?? true) {
        await androidNotificationService.updateStickyNotification(stats);
      } else {
        await androidNotificationService.dismissNotification();
      }
      return;
    }

    await updateWidget(WIDGET_ID, buildIOSWidgetVariants(stats), {
      deepLinkUrl: DEEP_LINKS.home,
    });

    try {
      await endAllLiveActivities();
    } catch {
      // No active Live Activity to end.
    }

    if (stats.config?.enableLiveActivity ?? true) {
      await startLiveActivity(buildLiveActivityVariantsIOS(stats), {
        activityName: ACTIVITY_NAME,
        deepLinkUrl: DEEP_LINKS.home,
      });
    }
  } catch (error) {
    console.warn('Failed to sync daily stats to widgets:', error);
  }
};
