'use no memo';

import { VoltraAndroid } from '@use-voltra/android';

import {
  CHART_FALLBACK_COLORS,
  resolveHeroMetric,
} from '../shared/widget.constants';
import type { WidgetStatsData } from '../shared/widget.interface';
import { resolveAndroidPalette } from './CompactWidgetAndroid';

export const LargeWidgetAndroid = ({ stats }: { stats: WidgetStatsData }) => {
  const hero = resolveHeroMetric(stats);
  const palette = resolveAndroidPalette(stats);
  const showTrend =
    (stats.config?.showWeeklyTrend ?? true) &&
    (stats.dailyTrend?.length ?? 0) > 0;
  const showLanguages =
    (stats.config?.showLanguageChart ?? true) &&
    (stats.topLanguages?.length ?? 0) > 0;
  const showProjects =
    (stats.config?.showProjects ?? true) &&
    (stats.topProjects?.length ?? 0) > 0;

  const trendData = (stats.dailyTrend ?? []).map((point, index) => ({
    x: `${point.label}${index}`,
    y: Math.max(0.1, Number((point.seconds / 3600).toFixed(2))),
  }));

  const sectorData = (stats.topLanguages ?? []).slice(0, 4).map((lang) => ({
    category: lang.name,
    value: Math.max(1, Math.round(lang.percent)),
  }));

  return (
    <VoltraAndroid.Column
      deepLinkUrl={hero.deepLink}
      style={{
        width: '100%',
        height: '100%',
        padding: 18,
        gap: 12,
        borderRadius: 24,
        backgroundColor: palette.surface,
      }}
    >
      <VoltraAndroid.Row
        style={{
          width: '100%',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <VoltraAndroid.Column style={{ flex: 1, gap: 2 }}>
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
          <VoltraAndroid.Text
            maxLines={1}
            style={{
              fontSize: 32,
              fontWeight: 'bold',
              color: palette.text,
            }}
          >
            {hero.value}
          </VoltraAndroid.Text>
          <VoltraAndroid.Text
            maxLines={1}
            style={{ fontSize: 11, color: palette.textSecondary }}
          >
            {hero.sublabel}
          </VoltraAndroid.Text>
        </VoltraAndroid.Column>
        <VoltraAndroid.ArcProgressIndicator
          progress={hero.progress}
          color={palette.primary}
          trackColor={palette.surfaceSubtle}
          style={{ width: 44, height: 44 }}
        />
      </VoltraAndroid.Row>

      {showTrend && (
        <VoltraAndroid.Column
          style={{
            flex: 1,
            width: '100%',
            padding: 12,
            gap: 6,
            borderRadius: 16,
            backgroundColor: palette.surfaceSubtle,
          }}
        >
          <VoltraAndroid.Text
            maxLines={1}
            style={{
              fontSize: 9,
              fontWeight: '700',
              color: palette.textSecondary,
            }}
          >
            7-DAY HOURS
          </VoltraAndroid.Text>
          <VoltraAndroid.Chart style={{ flex: 1, width: '100%' }}>
            <VoltraAndroid.BarMark
              data={trendData}
              color={palette.primary}
              cornerRadius={4}
            />
          </VoltraAndroid.Chart>
        </VoltraAndroid.Column>
      )}

      {(showLanguages || showProjects) && (
        <VoltraAndroid.Row
          style={{ width: '100%', gap: 10, alignItems: 'stretch' }}
        >
          {showLanguages && (
            <VoltraAndroid.Column
              style={{
                flex: 1,
                padding: 10,
                gap: 6,
                borderRadius: 16,
                backgroundColor: palette.surfaceSubtle,
              }}
            >
              <VoltraAndroid.Text
                maxLines={1}
                style={{
                  fontSize: 9,
                  fontWeight: '700',
                  color: palette.textSecondary,
                }}
              >
                LANGUAGES
              </VoltraAndroid.Text>
              <VoltraAndroid.Chart style={{ width: '100%', height: 68 }}>
                <VoltraAndroid.SectorMark
                  data={sectorData}
                  color={palette.primary}
                  innerRadius={0.6}
                  angularInset={2}
                />
              </VoltraAndroid.Chart>
              <VoltraAndroid.Text
                maxLines={1}
                style={{
                  fontSize: 11,
                  fontWeight: '600',
                  color: palette.text,
                }}
              >
                {stats.topLanguage
                  ? `${stats.topLanguage.name} ${Math.round(stats.topLanguage.percent)}%`
                  : ''}
              </VoltraAndroid.Text>
            </VoltraAndroid.Column>
          )}

          {showProjects && (
            <VoltraAndroid.Column
              style={{
                flex: 1.25,
                padding: 10,
                gap: 8,
                borderRadius: 16,
                backgroundColor: palette.surfaceSubtle,
                justifyContent: 'center',
              }}
            >
              <VoltraAndroid.Text
                maxLines={1}
                style={{
                  fontSize: 9,
                  fontWeight: '700',
                  color: palette.textSecondary,
                }}
              >
                PROJECTS
              </VoltraAndroid.Text>
              {(stats.topProjects ?? []).slice(0, 3).map((project, index) => (
                <VoltraAndroid.Row
                  key={project.name}
                  style={{
                    width: '100%',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 6,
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
                        fontSize: 11,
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
                      fontSize: 10,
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
        </VoltraAndroid.Row>
      )}
    </VoltraAndroid.Column>
  );
};
