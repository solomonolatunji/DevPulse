import { describe, expect, it, vi } from 'vitest';

import { AuthConfig } from '@/constants/auth';
import {
  getHistoricalRangeOptions,
  getRangeLabel,
  isValidStatsRange,
} from '@/constants/wakatime';
import type { WakaTimeSummary } from '@/interfaces/summary';
import { resolveStatsRange } from '@/utilities/dateUtils';
import { buildWidgetStatsFromSummary } from '@/utilities/widgetStats';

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

describe('WakaTime API improvements', () => {
  it('requests all required OAuth scopes including write_goals and read_orgs', () => {
    expect(AuthConfig.scopes).toEqual(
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
    expect(options.map((o) => o.value)).toEqual([
      '2027-01',
      '2026-12',
      '2027',
      '2026',
    ]);
  });

  it('builds widget stats from a status_bar/today summary payload', () => {
    const summary: WakaTimeSummary = {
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

    const result = buildWidgetStatsFromSummary(summary, 18000, widgetTheme);
    expect(result.todayPercent).toBe(50);
    expect(result.topProject?.name).toBe('DevPulse');
    expect(result.topLanguage?.name).toBe('TypeScript');
    expect(result.topLanguage?.percent).toBe(80);
  });
});
