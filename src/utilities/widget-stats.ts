import type { WakaTimeGoal } from '@/interfaces/goal';
import type { WakaTimeStats } from '@/interfaces/stats';
import type { WakaTimeSummary } from '@/interfaces/summary';
import { DEFAULT_WIDGET_CONFIG } from '@widgets/shared/widget.constants';
import type {
  WidgetConfig,
  WidgetDailyPoint,
  WidgetStatsData,
  WidgetThemeColors,
} from '@widgets/shared/widget.interface';

import { formatCompactDuration, formatDuration } from './formatters';

export const calculateDailyAveragePercent = (
  totalSeconds: number,
  dailyAverageSeconds: number,
) => {
  if (dailyAverageSeconds <= 0) {
    return 0;
  }

  return Math.min(100, Math.round((totalSeconds / dailyAverageSeconds) * 100));
};

export interface BuildWidgetStatsOptions {
  summary: WakaTimeSummary;
  dailyAverageSeconds: number;
  theme: WidgetThemeColors;
  weeklySummaries?: WakaTimeSummary[];
  stats?: WakaTimeStats['data'];
  goals?: WakaTimeGoal[];
  config?: Partial<WidgetConfig>;
  resolveLanguageColor?: (name: string) => string;
  resolveProjectColor?: (name: string) => string;
}

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const parseLocalCalendarDate = (dateStr?: string): Date => {
  if (!dateStr) return new Date();
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateStr);
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  return new Date(dateStr);
};

const buildDailyTrend = (summaries?: WakaTimeSummary[]): WidgetDailyPoint[] => {
  if (!summaries?.length) return [];
  const slice = summaries.slice(-7);
  return slice.map((entry, idx) => {
    const parsed = parseLocalCalendarDate(entry.range?.date);
    const label = Number.isNaN(parsed.getTime())
      ? `${idx + 1}`
      : WEEKDAY_LABELS[parsed.getDay()];
    return {
      label,
      seconds: entry.grand_total?.total_seconds || 0,
      isToday: idx === slice.length - 1,
    };
  });
};

const computeAiSummary = (stats?: WakaTimeStats['data']) => {
  if (!stats || stats.ai_additions === undefined) {
    return { aiPercent: undefined, aiLines: undefined };
  }
  const aiLines = (stats.ai_additions || 0) + (stats.ai_deletions || 0);
  const humanLines =
    (stats.human_additions || 0) + (stats.human_deletions || 0);
  const total = aiLines + humanLines;
  return {
    aiLines,
    aiPercent: total > 0 ? Math.round((aiLines / total) * 100) : 0,
  };
};

const pickPrimaryGoal = (goals?: WakaTimeGoal[]) => {
  const goal = goals?.[0];
  if (!goal) return undefined;
  const latest = goal.chart_data?.[goal.chart_data.length - 1];
  const percent =
    latest && latest.goal_seconds > 0
      ? Math.min(
          100,
          Math.round((latest.actual_seconds / latest.goal_seconds) * 100),
        )
      : 0;
  return {
    title: goal.title,
    percent,
    delta: goal.delta || '',
  };
};

export const buildWidgetStatsFromSummary = (
  summary: WakaTimeSummary,
  dailyAverageSeconds: number,
  widgetTheme: WidgetThemeColors,
): WidgetStatsData =>
  buildWidgetStatsPayload({
    summary,
    dailyAverageSeconds,
    theme: widgetTheme,
  });

export const buildWidgetStatsPayload = ({
  summary,
  dailyAverageSeconds,
  theme,
  weeklySummaries,
  stats,
  goals,
  config,
  resolveLanguageColor,
  resolveProjectColor,
}: BuildWidgetStatsOptions): WidgetStatsData => {
  const totalSeconds = summary.grand_total?.total_seconds || 0;
  const topProjects = (summary.projects ?? []).slice(0, 3).map((project) => ({
    name: project.name,
    text: formatCompactDuration(project.total_seconds || 0),
    seconds: project.total_seconds || 0,
    percent: project.percent,
    color: resolveProjectColor?.(project.name) ?? theme.primary,
  }));

  const topLanguages = (summary.languages ?? [])
    .slice(0, 3)
    .map((language) => ({
      name: language.name,
      percent: language.percent,
      color: resolveLanguageColor?.(language.name) ?? theme.primary,
    }));

  const { aiPercent, aiLines } = computeAiSummary(stats);

  return {
    todayTotalText: formatDuration(totalSeconds),
    todayTotalSeconds: totalSeconds,
    dailyAverageSeconds,
    todayPercent: calculateDailyAveragePercent(
      totalSeconds,
      dailyAverageSeconds,
    ),
    theme,
    topProject: topProjects[0],
    topProjects,
    topLanguage: topLanguages[0],
    topLanguages,
    dailyTrend: buildDailyTrend(weeklySummaries),
    primaryGoal: pickPrimaryGoal(goals),
    aiPercent,
    aiLines,
    activeProject: topProjects[0]?.name,
    config: {
      ...DEFAULT_WIDGET_CONFIG,
      ...config,
    },
  };
};
