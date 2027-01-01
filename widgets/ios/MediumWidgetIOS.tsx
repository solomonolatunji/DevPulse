'use no memo';

import { Voltra } from '@use-voltra/ios';

import {
  CHART_FALLBACK_COLORS,
  resolveHeroMetric,
} from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';

export const MediumWidgetIOS = ({ stats }: { stats: WidgetStatsData }) => {
  const hero = resolveHeroMetric(stats);
  const useGlass = stats.config?.colorStyle === 'dynamic_system';
  const showTrend =
    (stats.config?.showWeeklyTrend ?? true) &&
    (stats.dailyTrend?.length ?? 0) > 0;
  const projects = (stats.topProjects ?? []).slice(0, 3);
  const accent = stats.theme.primary;

  const chartData = (stats.dailyTrend ?? []).map((point, index) => ({
    x: `${point.label}${index}`,
    y: Math.max(0.1, Number((point.seconds / 3600).toFixed(2))),
  }));

  const body = (
    <Voltra.HStack
      style={{
        flex: 1,
        padding: 16,
        gap: 16,
        alignItems: 'stretch',
        backgroundColor: useGlass ? 'transparent' : stats.theme.surface,
      }}
    >
      <Voltra.VStack
        style={{
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <Voltra.HStack style={{ alignItems: 'center', gap: 6 }}>
          <Voltra.Symbol name="waveform.path.ecg" size={12} tintColor={accent} />
          <Voltra.Text
            numberOfLines={1}
            style={{
              fontSize: 10,
              fontWeight: '700',
              letterSpacing: 0.7,
              color: stats.theme.textSecondary,
            }}
          >
            {hero.label.toUpperCase()}
          </Voltra.Text>
        </Voltra.HStack>

        <Voltra.VStack style={{ gap: 4 }}>
          <Voltra.Text
            numberOfLines={1}
            style={{
              fontSize: 30,
              fontWeight: '800',
              letterSpacing: -1,
              color: stats.theme.text,
            }}
          >
            {hero.value}
          </Voltra.Text>
          <Voltra.LinearProgressView
            value={hero.progress}
            maximumValue={1}
            progressColor={accent}
            trackColor={stats.theme.surfaceSubtle}
            height={6}
            cornerRadius={3}
          />
          <Voltra.Text
            numberOfLines={1}
            style={{
              fontSize: 11,
              fontWeight: '500',
              color: stats.theme.textSecondary,
            }}
          >
            {hero.sublabel}
          </Voltra.Text>
        </Voltra.VStack>
      </Voltra.VStack>

      <Voltra.VStack
        style={{
          flex: 1.15,
          justifyContent: 'center',
          padding: 10,
          borderRadius: 14,
          backgroundColor: stats.theme.surfaceSubtle,
        }}
      >
        {showTrend ? (
          <Voltra.VStack style={{ flex: 1, gap: 6 }}>
            <Voltra.Text
              numberOfLines={1}
              style={{
                fontSize: 10,
                fontWeight: '700',
                letterSpacing: 0.5,
                color: stats.theme.textSecondary,
              }}
            >
              7-DAY TREND
            </Voltra.Text>
            <Voltra.Chart style={{ flex: 1 }}>
              <Voltra.BarMark
                data={chartData}
                color={accent}
                cornerRadius={4}
              />
            </Voltra.Chart>
          </Voltra.VStack>
        ) : (
          <Voltra.VStack style={{ gap: 8 }}>
            {projects.length > 0 ? (
              projects.map((project, index) => (
                <Voltra.HStack
                  key={project.name}
                  style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <Voltra.HStack style={{ alignItems: 'center', gap: 6, flex: 1 }}>
                    <Voltra.View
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
                    <Voltra.Text
                      numberOfLines={1}
                      style={{
                        fontSize: 12,
                        fontWeight: '600',
                        color: stats.theme.text,
                      }}
                    >
                      {project.name}
                    </Voltra.Text>
                  </Voltra.HStack>
                  <Voltra.Text
                    numberOfLines={1}
                    style={{
                      fontSize: 11,
                      fontWeight: '700',
                      color: stats.theme.textSecondary,
                    }}
                  >
                    {project.text}
                  </Voltra.Text>
                </Voltra.HStack>
              ))
            ) : (
              <Voltra.Text
                style={{ fontSize: 11, color: stats.theme.textSecondary }}
              >
                No activity yet
              </Voltra.Text>
            )}
          </Voltra.VStack>
        )}
      </Voltra.VStack>
    </Voltra.HStack>
  );

  return (
    <Voltra.Link destination={hero.deepLink}>
      {useGlass ? <Voltra.GlassContainer>{body}</Voltra.GlassContainer> : body}
    </Voltra.Link>
  );
};
