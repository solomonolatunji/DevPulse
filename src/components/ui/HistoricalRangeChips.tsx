import { useMemo } from 'react';

import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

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
  const options = useMemo(() => getHistoricalRangeOptions(), []);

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
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
});
