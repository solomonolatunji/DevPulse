import type { WakaTimeSummary } from '@/interfaces/summary';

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

export interface WidgetThemeColors {
  background: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  text: string;
  textSecondary: string;
  primary: string;
}

export const buildWidgetStatsFromSummary = (
  summary: WakaTimeSummary,
  dailyAverageSeconds: number,
  widgetTheme: WidgetThemeColors,
) => {
  const totalSeconds = summary.grand_total?.total_seconds || 0;
  const topProjectData = summary.projects?.[0];
  const topLanguageData = summary.languages?.[0];

  return {
    todayTotalText: formatDuration(totalSeconds),
    todayPercent: calculateDailyAveragePercent(
      totalSeconds,
      dailyAverageSeconds,
    ),
    theme: widgetTheme,
    topLanguage: topLanguageData
      ? {
          name: topLanguageData.name,
          percent: topLanguageData.percent,
          color: widgetTheme.primary,
        }
      : undefined,
    topProject: topProjectData
      ? {
          name: topProjectData.name,
          text: formatCompactDuration(topProjectData.total_seconds || 0),
          color: widgetTheme.primary,
        }
      : undefined,
  };
};
