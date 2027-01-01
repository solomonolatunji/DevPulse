'use no memo';

import { VoltraAndroid } from '@use-voltra/android';

import {
  CHART_FALLBACK_COLORS,
  resolveHeroMetric,
} from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';
import { resolveAndroidPalette } from './CompactWidgetAndroid';

export const WideWidgetAndroid = ({ stats }: { stats: WidgetStatsData }) => {
  const hero = resolveHeroMetric(stats);
  const palette = resolveAndroidPalette(stats);
  const showTrend =
    (stats.config?.showWeeklyTrend ?? true) &&
    (stats.dailyTrend?.length ?? 0) > 0;
  const projects = (stats.topProjects ?? []).slice(0, 3);

  const chartData = (stats.dailyTrend ?? []).map((point, index) => ({
    x: `${point.label}${index}`,
    y: Math.max(0.1, Number((point.seconds / 3600).toFixed(2))),
  }));

  return (
    <VoltraAndroid.Row
      deepLinkUrl={hero.deepLink}
      style={{
        width: '100%',
        height: '100%',
        padding: 16,
        gap: 14,
        borderRadius: 22,
        backgroundColor: palette.surface,
        alignItems: 'center',
      }}
    >
      <VoltraAndroid.Column
        style={{
          flex: 1,
          height: '100%',
          justifyContent: 'space-between',
        }}
      >
        <VoltraAndroid.Text
          maxLines={1}
          style={{
            fontSize: 10,
            fontWeight: '700',
            color: palette.textSecondary,
          }}
        >
          {hero.label.toUpperCase()}
        </VoltraAndroid.Text>
        <VoltraAndroid.Column style={{ gap: 6 }}>
          <VoltraAndroid.Text
            maxLines={1}
            style={{
              fontSize: 30,
              fontWeight: 'bold',
              color: palette.text,
            }}
          >
            {hero.value}
          </VoltraAndroid.Text>
          <VoltraAndroid.LinearProgressIndicator
            progress={hero.progress}
            color={palette.primary}
            backgroundColor={palette.surfaceSubtle}
            style={{ width: '100%', height: 6, borderRadius: 3 }}
          />
          <VoltraAndroid.Text
            maxLines={1}
            style={{
              fontSize: 11,
              color: palette.textSecondary,
            }}
          >
            {hero.sublabel}
          </VoltraAndroid.Text>
        </VoltraAndroid.Column>
      </VoltraAndroid.Column>

      <VoltraAndroid.Column
        style={{
          flex: 1.15,
          height: '100%',
          padding: 10,
          gap: 6,
          borderRadius: 16,
          backgroundColor: palette.surfaceSubtle,
          justifyContent: 'center',
        }}
      >
        {showTrend ? (
          <VoltraAndroid.Column style={{ flex: 1, width: '100%', gap: 4 }}>
            <VoltraAndroid.Text
              maxLines={1}
              style={{
                fontSize: 9,
                fontWeight: '700',
                color: palette.textSecondary,
              }}
            >
              7-DAY TREND
            </VoltraAndroid.Text>
            <VoltraAndroid.Chart style={{ flex: 1, width: '100%' }}>
              <VoltraAndroid.BarMark
                data={chartData}
                color={palette.primary}
                cornerRadius={4}
              />
            </VoltraAndroid.Chart>
          </VoltraAndroid.Column>
        ) : (
          <VoltraAndroid.Column style={{ gap: 8, width: '100%' }}>
            {projects.map((project, index) => (
              <VoltraAndroid.Row
                key={project.name}
                style={{
                  width: '100%',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <VoltraAndroid.Row
                  style={{ flex: 1, alignItems: 'center', gap: 6 }}
                >
                  <VoltraAndroid.Box
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 4,
                      backgroundColor:
                        project.color ||
                        CHART_FALLBACK_COLORS[
                          index % CHART_FALLBACK_COLORS.length
                        ],
                    }}
                  />
                  <VoltraAndroid.Text
                    maxLines={1}
                    style={{
                      flex: 1,
                      fontSize: 12,
                      fontWeight: '600',
                      color: palette.text,
                    }}
                  >
                    {project.name}
                  </VoltraAndroid.Text>
                </VoltraAndroid.Row>
                <VoltraAndroid.Text
                  maxLines={1}
                  style={{
                    fontSize: 11,
                    fontWeight: '700',
                    color: palette.textSecondary,
                  }}
                >
                  {project.text}
                </VoltraAndroid.Text>
              </VoltraAndroid.Row>
            ))}
          </VoltraAndroid.Column>
        )}
      </VoltraAndroid.Column>
    </VoltraAndroid.Row>
  );
};
