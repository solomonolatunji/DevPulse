'use no memo';

import { Voltra } from '@use-voltra/ios';

import {
  CHART_FALLBACK_COLORS,
  resolveHeroMetric,
} from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';

export const LargeWidgetIOS = ({ stats }: { stats: WidgetStatsData }) => {
  const hero = resolveHeroMetric(stats);
  const useGlass = stats.config?.colorStyle === 'dynamic_system';
  const showTrend =
    (stats.config?.showWeeklyTrend ?? true) &&
    (stats.dailyTrend?.length ?? 0) > 0;
  const showLanguages =
    (stats.config?.showLanguageChart ?? true) &&
    (stats.topLanguages?.length ?? 0) > 0;
  const showProjects =
    (stats.config?.showProjects ?? true) &&
    (stats.topProjects?.length ?? 0) > 0;
  const accent = stats.theme.primary;

  const trendData = (stats.dailyTrend ?? []).map((point, index) => ({
    x: `${point.label}${index}`,
    y: Math.max(0.1, Number((point.seconds / 3600).toFixed(2))),
  }));

  const sectorData = (stats.topLanguages ?? []).slice(0, 4).map((lang) => ({
    category: lang.name,
    value: Math.max(1, Math.round(lang.percent)),
  }));

  const body = (
    <Voltra.VStack
      style={{
        flex: 1,
        padding: 18,
        gap: 14,
        backgroundColor: useGlass ? 'transparent' : stats.theme.surface,
      }}
    >
      <Voltra.HStack
        style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}
      >
        <Voltra.VStack style={{ gap: 2 }}>
          <Voltra.HStack style={{ alignItems: 'center', gap: 6 }}>
            <Voltra.Symbol
              name="waveform.path.ecg"
              size={12}
              tintColor={accent}
            />
            <Voltra.Text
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
          <Voltra.Text
            numberOfLines={1}
            style={{
              fontSize: 34,
              fontWeight: '800',
              letterSpacing: -1,
              color: stats.theme.text,
            }}
          >
            {hero.value}
          </Voltra.Text>
          <Voltra.Text
            numberOfLines={1}
            style={{ fontSize: 11, color: stats.theme.textSecondary }}
          >
            {hero.sublabel}
          </Voltra.Text>
        </Voltra.VStack>

        <Voltra.Gauge
          value={hero.progress}
          minimumValue={0}
          maximumValue={1}
          gaugeStyle="accessoryCircularCapacity"
          tintColor={accent}
          style={{ width: 42, height: 42 }}
        />
      </Voltra.HStack>

      {showTrend && (
        <Voltra.VStack
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 14,
            backgroundColor: stats.theme.surfaceSubtle,
            gap: 6,
          }}
        >
          <Voltra.Text
            style={{
              fontSize: 10,
              fontWeight: '700',
              letterSpacing: 0.6,
              color: stats.theme.textSecondary,
            }}
          >
            7-DAY HOURS
          </Voltra.Text>
          <Voltra.Chart style={{ flex: 1 }}>
            <Voltra.BarMark data={trendData} color={accent} cornerRadius={5} />
          </Voltra.Chart>
        </Voltra.VStack>
      )}

      {(showLanguages || showProjects) && (
        <Voltra.HStack style={{ gap: 12, alignItems: 'stretch' }}>
          {showLanguages && (
            <Voltra.VStack
              style={{
                flex: 1,
                padding: 12,
                borderRadius: 14,
                backgroundColor: stats.theme.surfaceSubtle,
                gap: 6,
              }}
            >
              <Voltra.Text
                style={{
                  fontSize: 10,
                  fontWeight: '700',
                  letterSpacing: 0.6,
                  color: stats.theme.textSecondary,
                }}
              >
                LANGUAGES
              </Voltra.Text>
              <Voltra.Chart style={{ height: 74 }}>
                <Voltra.SectorMark
                  data={sectorData}
                  innerRadius={0.6}
                  angularInset={2}
                  color={accent}
                />
              </Voltra.Chart>
              <Voltra.Text
                numberOfLines={1}
                style={{
                  fontSize: 11,
                  fontWeight: '600',
                  color: stats.theme.text,
                }}
              >
                {stats.topLanguage?.name}{' '}
                {stats.topLanguage
                  ? `${Math.round(stats.topLanguage.percent)}%`
                  : ''}
              </Voltra.Text>
            </Voltra.VStack>
          )}

          {showProjects && (
            <Voltra.VStack
              style={{
                flex: 1.25,
                padding: 12,
                borderRadius: 14,
                backgroundColor: stats.theme.surfaceSubtle,
                gap: 8,
                justifyContent: 'center',
              }}
            >
              <Voltra.Text
                style={{
                  fontSize: 10,
                  fontWeight: '700',
                  letterSpacing: 0.6,
                  color: stats.theme.textSecondary,
                }}
              >
                PROJECTS
              </Voltra.Text>
              {(stats.topProjects ?? []).slice(0, 3).map((project, index) => (
                <Voltra.HStack
                  key={project.name}
                  style={{
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Voltra.HStack
                    style={{ alignItems: 'center', gap: 6, flex: 1 }}
                  >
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
              ))}
            </Voltra.VStack>
          )}
        </Voltra.HStack>
      )}
    </Voltra.VStack>
  );

  return (
    <Voltra.Link destination={hero.deepLink}>
      {useGlass ? <Voltra.GlassContainer>{body}</Voltra.GlassContainer> : body}
    </Voltra.Link>
  );
};
