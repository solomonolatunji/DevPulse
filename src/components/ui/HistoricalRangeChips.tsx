import { useEffect, useMemo, useState } from 'react';

import {
  AppState,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { format } from 'date-fns';

import {
  getHistoricalRangeOptions,
  type StatsRange,
} from '@/constants/wakatime';
import { useTheme } from '@/hooks/use-theme';

import { Typography } from './Typography';

interface HistoricalRangeChipsProps {
  value: StatsRange;
  onChange: (range: StatsRange) => void;
}

export const HistoricalRangeChips = ({
  value,
  onChange,
}: HistoricalRangeChipsProps) => {
  const { theme } = useTheme();
  const [dateKey, setDateKey] = useState(() =>
    format(new Date(), 'yyyy-MM-dd'),
  );

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        const nextKey = format(new Date(), 'yyyy-MM-dd');
        setDateKey((prev) => (prev === nextKey ? prev : nextKey));
      }
    });
    return () => subscription.remove();
  }, []);

  const options = useMemo(() => {
    const [year, month, day] = dateKey.split('-').map(Number);
    return getHistoricalRangeOptions(new Date(year, month - 1, day));
  }, [dateKey]);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {options.map((option) => {
        const isSelected = value === option.value;
        return (
          <TouchableOpacity
            key={option.value}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            hitSlop={{ top: 6, bottom: 6, left: 4, right: 4 }}
            onPress={() => onChange(option.value)}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected
                  ? theme.colors.primary + '18'
                  : theme.colors.surface,
                borderColor: isSelected
                  ? theme.colors.primary
                  : theme.colors.border,
              },
            ]}
          >
            <Typography
              variant="micro"
              weight={isSelected ? 'bold' : 'medium'}
              color={
                isSelected ? theme.colors.primary : theme.colors.textSecondary
              }
            >
              {option.label}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 12,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 999,
    borderWidth: 1,
  },
});
