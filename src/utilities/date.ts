import {
  endOfMonth,
  endOfYear,
  startOfMonth,
  startOfYear,
  subDays,
} from 'date-fns';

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

// WakaTime launched in 2013, so all_time starts there to avoid truncating old accounts.
const WAKATIME_EPOCH = new Date(2013, 0, 1);

export const getRangeDates = (range: TimeRange) => {
  const today = new Date();
  if (/^\d{4}$/.test(range)) {
    const yearDate = new Date(Number(range), 0, 1);
    return { start: startOfYear(yearDate), end: endOfYear(yearDate) };
  }
  if (/^\d{4}-\d{2}$/.test(range)) {
    const [year, month] = range.split('-').map(Number);
    const monthDate = new Date(year, month - 1, 1);
    return { start: startOfMonth(monthDate), end: endOfMonth(monthDate) };
  }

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
      return { start: WAKATIME_EPOCH, end: today };
    default:
      return { start: subDays(today, 6), end: today };
  }
};
