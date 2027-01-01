import { Platform } from 'react-native';

import { format, startOfDay, subDays } from 'date-fns';

import type { DailyHealthMetric } from '@/utilities/correlation';

export interface HealthFetchResult {
  available: boolean;
  authorized: boolean;
  platformLabel: string;
  days: DailyHealthMetric[];
  note?: string;
}

const getDateKeys = (dayCount: number) => {
  const today = new Date();
  return Array.from({ length: dayCount }, (_, index) =>
    format(subDays(today, dayCount - 1 - index), 'yyyy-MM-dd'),
  );
};

const buildEmptyDays = (
  dayCount: number,
): Record<string, DailyHealthMetric> => {
  const map: Record<string, DailyHealthMetric> = {};
  for (const date of getDateKeys(dayCount)) {
    map[date] = { date, steps: 0, sleepHours: 0 };
  }
  return map;
};

const fetchIosHealthMetrics = async (
  dayCount: number,
  requestAccess: boolean,
): Promise<HealthFetchResult> => {
  const platformLabel = 'Apple Health';
  try {
    const HealthKit = await import('@kingstinct/react-native-healthkit');
    const available = HealthKit.isHealthDataAvailable();
    if (!available) {
      return {
        available: false,
        authorized: false,
        platformLabel,
        days: [],
        note: 'Apple Health is not available on this device.',
      };
    }

    if (requestAccess) {
      await HealthKit.requestAuthorization({
        toRead: [
          'HKQuantityTypeIdentifierStepCount',
          'HKCategoryTypeIdentifierSleepAnalysis',
        ],
      });
    }

    const startDate = startOfDay(subDays(new Date(), dayCount - 1));
    const endDate = new Date();
    const byDate = buildEmptyDays(dayCount);

    const [stepSamples, sleepSamples] = await Promise.all([
      HealthKit.queryQuantitySamples('HKQuantityTypeIdentifierStepCount', {
        limit: 0,
        unit: 'count',
        filter: { date: { startDate, endDate } },
      }),
      HealthKit.queryCategorySamples('HKCategoryTypeIdentifierSleepAnalysis', {
        limit: 0,
        filter: { date: { startDate, endDate } },
      }),
    ]);

    for (const sample of stepSamples) {
      const key = format(new Date(sample.startDate), 'yyyy-MM-dd');
      if (byDate[key]) {
        byDate[key].steps += Math.round(sample.quantity);
      }
    }

    for (const sample of sleepSamples) {
      const key = format(new Date(sample.endDate), 'yyyy-MM-dd');
      if (byDate[key]) {
        const hours =
          (new Date(sample.endDate).getTime() -
            new Date(sample.startDate).getTime()) /
          3_600_000;
        if (hours > 0 && hours < 16) {
          byDate[key].sleepHours += hours;
        }
      }
    }

    const days = Object.values(byDate).map((entry) => ({
      ...entry,
      sleepHours: Number(entry.sleepHours.toFixed(1)),
    }));
    const hasSamples = days.some((day) => day.steps > 0 || day.sleepHours > 0);

    return {
      available: true,
      // Empty initial queries cannot prove read permission was granted,
      // so treat only explicit connect requests or returned samples as authorized.
      authorized: requestAccess || hasSamples,
      platformLabel,
      days,
    };
  } catch {
    return {
      available: false,
      authorized: false,
      platformLabel,
      days: [],
      note: 'Requires an EAS development build with Apple Health enabled.',
    };
  }
};

const fetchAndroidHealthMetrics = async (
  dayCount: number,
  requestAccess: boolean,
): Promise<HealthFetchResult> => {
  const platformLabel = 'Health Connect';
  try {
    const HealthConnect = await import('react-native-health-connect');
    const initialized = await HealthConnect.initialize();
    if (!initialized) {
      return {
        available: false,
        authorized: false,
        platformLabel,
        days: [],
        note: 'Health Connect is not installed or unavailable on this device.',
      };
    }

    if (requestAccess) {
      await HealthConnect.requestPermission([
        { accessType: 'read', recordType: 'Steps' },
        { accessType: 'read', recordType: 'SleepSession' },
      ]);
    }

    const startTime = startOfDay(
      subDays(new Date(), dayCount - 1),
    ).toISOString();
    const endTime = new Date().toISOString();
    const byDate = buildEmptyDays(dayCount);

    const [stepsResult, sleepResult] = await Promise.all([
      HealthConnect.readRecords('Steps', {
        timeRangeFilter: { operator: 'between', startTime, endTime },
      }),
      HealthConnect.readRecords('SleepSession', {
        timeRangeFilter: { operator: 'between', startTime, endTime },
      }),
    ]);

    for (const record of stepsResult.records) {
      const key = format(new Date(record.startTime), 'yyyy-MM-dd');
      if (byDate[key]) {
        byDate[key].steps += record.count;
      }
    }

    for (const record of sleepResult.records) {
      const key = format(new Date(record.endTime), 'yyyy-MM-dd');
      if (byDate[key]) {
        const hours =
          (new Date(record.endTime).getTime() -
            new Date(record.startTime).getTime()) /
          3_600_000;
        if (hours > 0 && hours < 16) {
          byDate[key].sleepHours += hours;
        }
      }
    }

    const days = Object.values(byDate).map((entry) => ({
      ...entry,
      sleepHours: Number(entry.sleepHours.toFixed(1)),
    }));
    const hasSamples = days.some((day) => day.steps > 0 || day.sleepHours > 0);

    return {
      available: true,
      // Empty initial queries cannot prove read permission was granted,
      // so treat only explicit connect requests or returned samples as authorized.
      authorized: requestAccess || hasSamples,
      platformLabel,
      days,
    };
  } catch {
    return {
      available: false,
      authorized: false,
      platformLabel,
      days: [],
      note: 'Requires an EAS development build with Health Connect enabled.',
    };
  }
};

export const healthService = {
  getPlatformLabel: () =>
    Platform.OS === 'ios'
      ? 'Apple Health'
      : Platform.OS === 'android'
        ? 'Health Connect'
        : 'Device Health',

  fetchRecentMetrics: async (
    dayCount: number = 7,
    requestAccess: boolean = false,
  ): Promise<HealthFetchResult> => {
    if (Platform.OS === 'ios') {
      return fetchIosHealthMetrics(dayCount, requestAccess);
    }
    if (Platform.OS === 'android') {
      return fetchAndroidHealthMetrics(dayCount, requestAccess);
    }
    return {
      available: false,
      authorized: false,
      platformLabel: 'Device Health',
      days: [],
      note: 'Health correlation is only available on iOS and Android devices.',
    };
  },
};
