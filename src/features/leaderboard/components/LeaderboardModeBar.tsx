import React from 'react';

import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { Typography } from '@/components';
import { LeaderboardBoardType, LeaderboardMode } from '@/enums';
import { useTheme } from '@/hooks';

interface LeaderboardModeBarProps {
  mode: LeaderboardMode;
  onModeChange: (mode: LeaderboardMode) => void;
  boardType: LeaderboardBoardType | 'time' | 'ai';
  onBoardTypeChange: (type: 'time' | 'ai') => void;
}

export function LeaderboardModeBar({
  mode,
  onModeChange,
  boardType,
  onBoardTypeChange,
}: LeaderboardModeBarProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.wrapper}>
      <View
        accessibilityRole="tablist"
        style={[
          styles.segmented,
          { backgroundColor: theme.colors.surfaceHighlight },
        ]}
      >
        {(
          [
            { key: LeaderboardMode.Public, label: 'GLOBAL' },
            { key: LeaderboardMode.Private, label: 'PRIVATE' },
          ] as const
        ).map((tab) => {
          const active = mode === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.7}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              onPress={() => onModeChange(tab.key)}
              style={[
                styles.segmentBtn,
                active && { backgroundColor: theme.colors.surface },
              ]}
            >
              <Typography
                variant="caption"
                weight="bold"
                color={
                  active ? theme.colors.primary : theme.colors.textSecondary
                }
              >
                {tab.label}
              </Typography>
            </TouchableOpacity>
          );
        })}
      </View>

      {mode === LeaderboardMode.Public && (
        <View accessibilityRole="tablist" style={styles.boardRow}>
          {(
            [
              { key: LeaderboardBoardType.Time, label: 'HOURS CODED' },
              { key: LeaderboardBoardType.AI, label: 'AI LINES' },
            ] as const
          ).map((tab) => {
            const active = boardType === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                activeOpacity={0.7}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => onBoardTypeChange(tab.key)}
                style={[
                  styles.boardBtn,
                  {
                    backgroundColor: active
                      ? theme.colors.primary
                      : theme.colors.surface,
                  },
                ]}
              >
                <Typography
                  variant="caption"
                  weight="bold"
                  color={
                    active
                      ? theme.colors.primaryForeground
                      : theme.colors.textSecondary
                  }
                  style={styles.boardLabel}
                >
                  {tab.label}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingTop: 8,
    gap: 8,
  },
  segmented: {
    flexDirection: 'row',
    borderRadius: 10,
    padding: 3,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  boardRow: {
    flexDirection: 'row',
    paddingBottom: 4,
    gap: 8,
  },
  boardBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  boardLabel: {
    letterSpacing: 0.5,
  },
});
