import type { WidgetConfig, WidgetStatsData } from './widget.interface';

export const WIDGET_ID = 'devpulse_widget';
export const ACTIVITY_NAME = 'devpulse_stats';
export const ONGOING_NOTIFICATION_ID = 'devpulse_live_coding';
export const ONGOING_CHANNEL_ID = 'devpulse_live_stats';

export const DEEP_LINKS = {
  home: 'devpulse://',
  dailyStats: 'devpulse://stats/daily',
  projects: 'devpulse://projects',
  goals: 'devpulse://goals',
  aiStats: 'devpulse://stats/ai',
} as const;

export const DEFAULT_WIDGET_CONFIG: WidgetConfig = {
  primaryMetric: 'today_time',
  colorStyle: 'brand_accent',
  showProjects: true,
  showLanguageChart: true,
  showWeeklyTrend: true,
  enableLiveActivity: true,
  enableOngoingNotification: true,
};

export const DEFAULT_WIDGET_STATS: WidgetStatsData = {
  todayTotalText: '0m',
  todayTotalSeconds: 0,
  dailyAverageSeconds: 0,
  todayPercent: 0,
  theme: {
    background: '#0A0A0A',
    surface: '#141414',
    surfaceSubtle: '#1E1E1E',
    border: '#262626',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    primary: '#38BDF8',
  },
  config: DEFAULT_WIDGET_CONFIG,
};

export interface ResolvedHeroMetric {
  value: string;
  label: string;
  sublabel: string;
  progress: number;
  deepLink: string;
}

export const resolveHeroMetric = (
  stats: WidgetStatsData,
): ResolvedHeroMetric => {
  const metric = stats.config?.primaryMetric ?? 'today_time';

  switch (metric) {
    case 'goal_progress': {
      if (stats.primaryGoal) {
        const clamped = Math.min(100, Math.max(0, stats.primaryGoal.percent));
        return {
          value: `${Math.round(clamped)}%`,
          label: stats.primaryGoal.title,
          sublabel: stats.primaryGoal.delta || 'active goal',
          progress: clamped / 100,
          deepLink: DEEP_LINKS.goals,
        };
      }
      break;
    }
    case 'top_project': {
      if (stats.topProject) {
        return {
          value: stats.topProject.text,
          label: stats.topProject.name,
          sublabel: 'top project today',
          progress: Math.min(1, Math.max(0, stats.todayPercent / 100)),
          deepLink: DEEP_LINKS.projects,
        };
      }
      break;
    }
    case 'ai_percent': {
      const aiPercent = Math.min(100, Math.max(0, stats.aiPercent ?? 0));
      return {
        value: `${Math.round(aiPercent)}%`,
        label: 'AI assisted',
        sublabel: stats.aiLines
          ? `${stats.aiLines} AI lines`
          : stats.todayTotalText,
        progress: aiPercent / 100,
        deepLink: DEEP_LINKS.aiStats,
      };
    }
    default:
      break;
  }

  return {
    value: stats.todayTotalText,
    label: 'Today',
    sublabel: `${stats.todayPercent}% of daily avg`,
    progress: Math.min(1, Math.max(0, stats.todayPercent / 100)),
    deepLink: DEEP_LINKS.dailyStats,
  };
};

export const CHART_FALLBACK_COLORS = [
  '#38BDF8',
  '#818CF8',
  '#34D399',
  '#FBBF24',
] as const;
