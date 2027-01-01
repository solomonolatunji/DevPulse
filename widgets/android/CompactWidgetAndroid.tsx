'use no memo';

import {
  AndroidDynamicColors,
  type AndroidColorValue,
  VoltraAndroid,
} from '@use-voltra/android';

import { resolveHeroMetric } from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';

export const resolveAndroidPalette = (stats: WidgetStatsData) => {
  const dynamic = stats.config?.colorStyle === 'dynamic_system';
  return {
    surface: (dynamic
      ? AndroidDynamicColors.surface
      : stats.theme.surface) as AndroidColorValue,
    surfaceSubtle: (dynamic
      ? AndroidDynamicColors.surfaceVariant
      : stats.theme.surfaceSubtle) as AndroidColorValue,
    text: (dynamic
      ? AndroidDynamicColors.onSurface
      : stats.theme.text) as AndroidColorValue,
    textSecondary: (dynamic
      ? AndroidDynamicColors.onSurfaceVariant
      : stats.theme.textSecondary) as AndroidColorValue,
    primary: (dynamic
      ? AndroidDynamicColors.primary
      : stats.theme.primary) as AndroidColorValue,
    border: (dynamic
      ? AndroidDynamicColors.outline
      : stats.theme.border) as AndroidColorValue,
  };
};

export const CompactWidgetAndroid = ({ stats }: { stats: WidgetStatsData }) => {
  const hero = resolveHeroMetric(stats);
  const palette = resolveAndroidPalette(stats);

  return (
    <VoltraAndroid.Column
      deepLinkUrl={hero.deepLink}
      style={{
        width: '100%',
        height: '100%',
        padding: 14,
        borderRadius: 22,
        backgroundColor: palette.surface,
        justifyContent: 'space-between',
      }}
    >
      <VoltraAndroid.Row
        style={{
          width: '100%',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <VoltraAndroid.Text
          maxLines={1}
          style={{
            flex: 1,
            fontSize: 10,
            fontWeight: '700',
            color: palette.textSecondary,
          }}
        >
          {hero.label.toUpperCase()}
        </VoltraAndroid.Text>
        <VoltraAndroid.ArcProgressIndicator
          progress={hero.progress}
          color={palette.primary}
          trackColor={palette.surfaceSubtle}
          style={{ width: 28, height: 28 }}
        />
      </VoltraAndroid.Row>

      <VoltraAndroid.Column style={{ gap: 2 }}>
        <VoltraAndroid.Text
          maxLines={1}
          style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: palette.text,
          }}
        >
          {hero.value}
        </VoltraAndroid.Text>
        <VoltraAndroid.Text
          maxLines={1}
          style={{
            fontSize: 11,
            fontWeight: '500',
            color: palette.textSecondary,
          }}
        >
          {hero.sublabel}
        </VoltraAndroid.Text>
      </VoltraAndroid.Column>
    </VoltraAndroid.Column>
  );
};
