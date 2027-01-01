import { subDays } from 'date-fns';

import {
  type PresetStatsRange,
  type StatsRange,
  isValidStatsRange,
} from '@/constants/wakatime';
import { WakaTimePresetRange } from '@/enums';

export type TimeRange = StatsRange;

export const VALID_TIME_RANGES: PresetStatsRange[] = [
  WakaTimePresetRange.Last7Days,
  WakaTimePresetRange.Last30Days,
  WakaTimePresetRange.Last6Months,
  WakaTimePresetRange.LastYear,
  WakaTimePresetRange.AllTime,
];

export const RANGE_API_MAP: Record<PresetStatsRange, PresetStatsRange> = {
  last_7_days: WakaTimePresetRange.Last7Days,
  last_30_days: WakaTimePresetRange.Last30Days,
  last_6_months: WakaTimePresetRange.Last6Months,
  last_year: WakaTimePresetRange.LastYear,
  all_time: WakaTimePresetRange.AllTime,
};

export const resolveStatsRange = (range: string): StatsRange => {
  return isValidStatsRange(range) ? range : WakaTimePresetRange.Last7Days;
};

export const getRangeDates = (range: TimeRange) => {
  const today = new Date();
  switch (range) {
    case 'last_7_days':
      return { start: subDays(today, 6), end: today };
    case 'last_30_days':
      return { start: subDays(today, 29), end: today };
    case 'last_6_months':
      return { start: subDays(today, 180), end: today };
    case 'last_year':
      return { start: subDays(today, 364), end: today };
    case 'all_time':
      return { start: subDays(today, 3650), end: today };
    default:
      return { start: subDays(today, 6), end: today };
  }
};
