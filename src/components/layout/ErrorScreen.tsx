import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { type ErrorBoundaryProps } from 'expo-router';

import { darkTheme } from '@/theme/dark';
import { lightTheme } from '@/theme/light';

/**
 * Root-level fallback rendered by Expo Router outside AppProviders,
 * so it must not depend on ThemeContext or app providers.
 */
export default function ErrorBoundary({ error, retry }: ErrorBoundaryProps) {
  const palette = useColorScheme() === 'dark' ? darkTheme : lightTheme;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: palette.colors.background }]}
      edges={['top', 'left', 'right']}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.iconCircle,
            { backgroundColor: palette.colors.surfaceSubtle },
          ]}
        >
          <Text style={[styles.iconText, { color: palette.colors.primary }]}>
            !
          </Text>
        </View>

        <Text style={[styles.title, { color: palette.colors.text }]}>
          Something went wrong
        </Text>

        <Text style={[styles.message, { color: palette.colors.textSecondary }]}>
          {error?.message || 'An unexpected runtime error occurred.'}
        </Text>

        {error?.stack ? (
          <View
            style={[
              styles.stackCard,
              {
                backgroundColor: palette.colors.surface,
                borderColor: palette.colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.stackText,
                { color: palette.colors.textSecondary },
              ]}
              numberOfLines={20}
            >
              {error.stack}
            </Text>
          </View>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={() => void retry()}
          style={({ pressed }) => [
            styles.retryButton,
            {
              backgroundColor: palette.colors.primary,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          <Text
            style={[
              styles.retryLabel,
              { color: palette.colors.primaryForeground },
            ]}
          >
            Try Again
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  iconText: {
    fontSize: 32,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
  },
  stackCard: {
    width: '100%',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  stackText: {
    fontSize: 12,
    lineHeight: 18,
  },
  retryButton: {
    width: '100%',
    minHeight: 52,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  retryLabel: {
    fontSize: 16,
    fontWeight: '700',
  },
});
