import { describe, expect, it, vi } from 'vitest';

import { AUTH_CONFIG } from '@/constants/auth';
import {
  getHistoricalRangeOptions,
  getRangeLabel,
  isValidStatsRange,
} from '@/constants/wakatime';
import type { WakaTimeSummary } from '@/interfaces/summary';
import { resolveStatsRange } from '@/utilities/date';
import { buildWidgetStatsPayload } from '@/utilities/widget-stats';
import {
  DEFAULT_WIDGET_CONFIG,
  resolveHeroMetric,
} from '@widgets/shared/widget.constants';

vi.mock('expo-auth-session', () => ({
  makeRedirectUri: vi.fn(({ scheme, path }) => `${scheme}://${path}`),
}));

vi.mock('@/utilities/config', () => ({
  config: {
    WAKATIME_API_BASE_URL: 'https://api.wakatime.com/api/v1',
    WAKATIME_APP_ID: 'test-app-id',
    WAKATIME_APP_SECRET: 'test-app-secret',
    WAKATIME_AUTH_ENDPOINT: 'https://wakatime.com/oauth/authorize',
    WAKATIME_TOKEN_ENDPOINT: 'https://wakatime.com/oauth/token',
    WAKATIME_REVOCATION_ENDPOINT: 'https://wakatime.com/oauth/revoke',
  },
}));

const sampleSummary: WakaTimeSummary = {
  grand_total: {
    digital: '2:30',
    hours: 2,
    minutes: 30,
    text: '2 hrs 30 mins',
    total_seconds: 9000,
  },
  range: {
    date: '2027-01-01',
    start: '2027-01-01T00:00:00Z',
    end: '2027-01-01T23:59:59Z',
    text: 'Today',
    timezone: 'UTC',
  },
  projects: [
    {
      name: 'DevPulse',
      total_seconds: 5400,
      percent: 60,
      digital: '1:30',
      text: '1 hr 30 mins',
      hours: 1,
      minutes: 30,
    },
  ],
  languages: [
    {
      name: 'TypeScript',
      total_seconds: 7200,
      percent: 80,
      digital: '2:00',
      text: '2 hrs',
      hours: 2,
      minutes: 0,
    },
  ],
  categories: [],
  editors: [],
  operating_systems: [],
};

const widgetTheme = {
  background: '#000',
  surface: '#111',
  surfaceSubtle: '#222',
  border: '#333',
  text: '#fff',
  textSecondary: '#aaa',
  primary: '#38BDF8',
};

describe('WakaTime API & Voltra widget improvements', () => {
  it('requests all required OAuth scopes including write_goals and read_orgs', () => {
    expect(AUTH_CONFIG.scopes).toEqual(
      expect.arrayContaining([
        'email',
        'read_stats',
        'read_stats.editors',
        'read_summaries',
        'read_goals',
        'write_goals',
        'read_heartbeats',
        'read_orgs',
        'read_private_leaderboards',
      ]),
    );
  });

  it('validates preset, year (YYYY), and month (YYYY-MM) ranges', () => {
    expect(isValidStatsRange('last_7_days')).toBe(true);
    expect(isValidStatsRange('2026')).toBe(true);
    expect(isValidStatsRange('2026-12')).toBe(true);
    expect(isValidStatsRange('2026-13')).toBe(false);
    expect(isValidStatsRange('invalid')).toBe(false);

    expect(resolveStatsRange('2025-07')).toBe('2025-07');
    expect(resolveStatsRange('bad')).toBe('last_7_days');
    expect(getRangeLabel('2026')).toBe('2026');

    const options = getHistoricalRangeOptions(new Date(2027, 0, 1));
    expect(options.map((option) => option.value)).toEqual([
      '2027-01',
      '2026-12',
      '2027',
      '2026',
    ]);
  });

  it('builds rich widget payloads with 7-day trend, AI percent, and goal progress', () => {
    const payload = buildWidgetStatsPayload({
      summary: sampleSummary,
      dailyAverageSeconds: 18000,
      theme: widgetTheme,
      weeklySummaries: [sampleSummary],
      stats: {
        languages: [],
        editors: [],
        operating_systems: [],
        categories: [],
        machines: [],
        projects: [],
        daily_average: 18000,
        daily_average_including_other_language: 18000,
        human_readable_daily_average: '5 hrs',
        total_seconds: 9000,
        human_readable_total: '2 hrs 30 mins',
        ai_additions: 40,
        ai_deletions: 10,
        human_additions: 40,
        human_deletions: 10,
        is_up_to_date: true,
        start: '',
        end: '',
        timezone: 'UTC',
      },
      goals: [
        {
          id: 'goal-1',
          title: 'Code 4 hrs daily',
          short_title: 'Code 4h',
          type: 'coding',
          delta: 'day',
          cumulative_status: 'success',
          improvement_status: 'success',
          editors: [],
          subscribed: false,
          ignore_days: [],
          ignore_zero_days: false,
          is_current_user_owner: true,
          is_enabled: true,
          is_inverse: false,
          is_snoozed: false,
          is_tweeting: false,
          languages: [],
          projects: [],
          range_text: 'Today',
          seconds: 14400,
          status: 'success',
          average_status: 'success',
          subscribers: [],
          created_at: '',
          chart_data: [
            {
              actual_seconds: 10800,
              goal_seconds: 14400,
              actual_seconds_text: '3 hrs',
              goal_seconds_text: '4 hrs',
              range: {
                date: '2027-01-01',
                start: '',
                end: '',
                text: 'Today',
                timezone: 'UTC',
              },
              range_status: 'success',
              range_status_reason: '',
            },
          ],
        },
      ],
      config: { ...DEFAULT_WIDGET_CONFIG, primaryMetric: 'goal_progress' },
    });

    expect(payload.todayPercent).toBe(50);
    expect(payload.topProject?.name).toBe('DevPulse');
    expect(payload.topLanguage?.name).toBe('TypeScript');
    expect(payload.dailyTrend).toHaveLength(1);
    expect(payload.aiPercent).toBe(50);
    expect(payload.aiLines).toBe(50);
    expect(payload.primaryGoal?.percent).toBe(75);
    expect(resolveHeroMetric(payload).value).toBe('75%');
    expect(
      resolveHeroMetric({
        ...payload,
        config: { ...DEFAULT_WIDGET_CONFIG, primaryMetric: 'ai_percent' },
      }).value,
    ).toBe('50%');
  });
});
