import { WakaTimePresetRange } from '@/enums';

export const STATS_RANGES = [
  { label: '7 Days', value: WakaTimePresetRange.Last7Days },
  { label: '30 Days', value: WakaTimePresetRange.Last30Days },
  { label: '6 Months', value: WakaTimePresetRange.Last6Months },
  { label: '1 Year', value: WakaTimePresetRange.LastYear },
  { label: 'All Time', value: WakaTimePresetRange.AllTime },
] as const;

export type PresetStatsRange = `${WakaTimePresetRange}`;
export type WakaTimeYearRange = `${number}`;
export type WakaTimeMonthRange = `${number}-${number}`;
export type StatsRange =
  | PresetStatsRange
  | WakaTimeYearRange
  | WakaTimeMonthRange;

const YEAR_REGEX = /^\d{4}$/;
const MONTH_REGEX = /^\d{4}-(0[1-9]|1[0-2])$/;

export const isPresetStatsRange = (
  value: string,
): value is PresetStatsRange => {
  return STATS_RANGES.some((r) => r.value === value);
};

export const isValidStatsRange = (value: string): value is StatsRange => {
  return (
    isPresetStatsRange(value) ||
    YEAR_REGEX.test(value) ||
    MONTH_REGEX.test(value)
  );
};

export const getHistoricalRangeOptions = (now: Date = new Date()) => {
  const year = now.getFullYear();
  const prevYear = year - 1;
  const month = now.getMonth() + 1;
  const prevMonthDate = new Date(year, now.getMonth() - 1, 1);
  const currentMonthStr = `${year}-${String(month).padStart(2, '0')}`;
  const prevMonthStr = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}`;

  return [
    { label: currentMonthStr, value: currentMonthStr as StatsRange },
    { label: prevMonthStr, value: prevMonthStr as StatsRange },
    { label: String(year), value: String(year) as StatsRange },
    { label: String(prevYear), value: String(prevYear) as StatsRange },
  ];
};

export const getRangeLabel = (value: string): string => {
  return STATS_RANGES.find((r) => r.value === value)?.label || value;
};
