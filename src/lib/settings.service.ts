import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_WIDGET_CONFIG } from '@widgets/shared/widget.constants';
import type { WidgetConfig } from '@widgets/shared/widget.interface';

export interface AppSettings {
  themeMode: 'light' | 'dark' | 'system';
  accentColor: string;
  collectCrashes: boolean;
  collectPerformance: boolean;
  collectAnalytics: boolean;
  widgetConfig: WidgetConfig;
}

const SETTINGS_STORAGE_KEY = '@app_settings';

const DEFAULT_SETTINGS: AppSettings = {
  themeMode: 'system',
  accentColor: '#3B82F6',
  collectCrashes: true,
  collectPerformance: true,
  collectAnalytics: true,
  widgetConfig: DEFAULT_WIDGET_CONFIG,
};

export const settingsService = {
  getSettings: async (): Promise<AppSettings> => {
    try {
      const jsonValue = await AsyncStorage.getItem(SETTINGS_STORAGE_KEY);
      if (jsonValue != null) {
        const parsed = JSON.parse(jsonValue) as Partial<AppSettings>;
        return {
          ...DEFAULT_SETTINGS,
          ...parsed,
          widgetConfig: {
            ...DEFAULT_WIDGET_CONFIG,
            ...parsed.widgetConfig,
          },
        };
      }
      return DEFAULT_SETTINGS;
    } catch (error) {
      console.error('Failed to fetch settings:', error);
      return DEFAULT_SETTINGS;
    }
  },

  updateSettings: async (update: Partial<AppSettings>) => {
    try {
      const currentSettings = await settingsService.getSettings();
      const newSettings: AppSettings = {
        ...currentSettings,
        ...update,
        widgetConfig: update.widgetConfig
          ? { ...currentSettings.widgetConfig, ...update.widgetConfig }
          : currentSettings.widgetConfig,
      };
      await AsyncStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(newSettings),
      );
      return newSettings;
    } catch (error) {
      console.error('Failed to update settings:', error);
      return DEFAULT_SETTINGS;
    }
  },
};
