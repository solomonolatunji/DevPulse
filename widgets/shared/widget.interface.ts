export type WidgetPrimaryMetric =
  | 'today_time'
  | 'goal_progress'
  | 'top_project'
  | 'ai_percent';

export type WidgetColorStyle = 'brand_accent' | 'dynamic_system';

export interface WidgetConfig {
  primaryMetric: WidgetPrimaryMetric;
  colorStyle: WidgetColorStyle;
  showProjects: boolean;
  showLanguageChart: boolean;
  showWeeklyTrend: boolean;
  enableLiveActivity: boolean;
  enableOngoingNotification: boolean;
}

export interface WidgetThemeColors {
  background: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  text: string;
  textSecondary: string;
  primary: string;
}

export interface WidgetProjectItem {
  name: string;
  text: string;
  seconds: number;
  percent?: number;
  color?: string;
}

export interface WidgetLanguageItem {
  name: string;
  percent: number;
  color?: string;
}

export interface WidgetDailyPoint {
  label: string;
  seconds: number;
  isToday?: boolean;
}

export interface WidgetGoalSummary {
  title: string;
  percent: number;
  delta: string;
}

export interface WidgetStatsData {
  todayTotalText: string;
  todayTotalSeconds: number;
  dailyAverageSeconds: number;
  todayPercent: number;
  theme: WidgetThemeColors;
  topProject?: WidgetProjectItem;
  topProjects?: WidgetProjectItem[];
  topLanguage?: WidgetLanguageItem;
  topLanguages?: WidgetLanguageItem[];
  dailyTrend?: WidgetDailyPoint[];
  primaryGoal?: WidgetGoalSummary;
  aiPercent?: number;
  aiLines?: number;
  sessionStartedAtMs?: number;
  activeProject?: string;
  config?: WidgetConfig;
}
