import { Platform } from 'react-native';

import { AndroidOngoingNotification } from '@use-voltra/android';
import {
  stopAndroidOngoingNotification,
  upsertAndroidOngoingNotification,
} from '@use-voltra/android-client';
import {
  DEEP_LINKS,
  ONGOING_CHANNEL_ID,
  ONGOING_NOTIFICATION_ID,
  resolveHeroMetric,
} from '@widgets/shared/widget.constants';
import type { WidgetStatsData } from '@widgets/shared/widget.interface';

import { telemetryService } from './telemetry.service';

/**
 * Manages the Android promoted ongoing coding notification via Voltra v2.
 */
class AndroidNotificationService {
  async updateStickyNotification(stats: WidgetStatsData) {
    if (Platform.OS !== 'android') return;

    try {
      const hero = resolveHeroMetric(stats);
      const maxSeconds = Math.max(stats.dailyAverageSeconds, 3600);
      const progressValue = Math.min(
        maxSeconds,
        Math.round(hero.progress * maxSeconds),
      );
      const title = stats.activeProject
        ? `${stats.activeProject} · ${hero.value}`
        : `DevPulse · ${hero.value}`;

      const metric = stats.config?.primaryMetric ?? 'today_time';
      const publicText =
        metric === 'today_time'
          ? `${hero.value} coded today`
          : 'Coding activity active';

      await upsertAndroidOngoingNotification(
        <AndroidOngoingNotification.Progress
          title={title}
          text={hero.sublabel}
          shortCriticalText={hero.value}
          value={progressValue}
          max={maxSeconds}
          publicVersion={{
            title: 'DevPulse',
            text: publicText,
          }}
        >
          <AndroidOngoingNotification.Action
            title="Daily Stats"
            deepLinkUrl={DEEP_LINKS.dailyStats}
          />
          <AndroidOngoingNotification.Action
            title="Projects"
            deepLinkUrl={DEEP_LINKS.projects}
          />
        </AndroidOngoingNotification.Progress>,
        {
          notificationId: ONGOING_NOTIFICATION_ID,
          channelId: ONGOING_CHANNEL_ID,
          deepLinkUrl: hero.deepLink,
          color: stats.theme.primary,
          category: 'progress',
          visibility: 'private',
          requestPromotedOngoing: true,
          fallbackBehavior: 'standard',
        },
      );
    } catch (error) {
      telemetryService.captureException(error, {
        area: 'ongoing_notification_update',
      });
    }
  }

  async dismissNotification() {
    if (Platform.OS !== 'android') return;

    try {
      await stopAndroidOngoingNotification(ONGOING_NOTIFICATION_ID);
    } catch (error) {
      telemetryService.captureException(error, {
        area: 'ongoing_notification_dismiss',
      });
    }
  }
}

export const androidNotificationService = new AndroidNotificationService();
