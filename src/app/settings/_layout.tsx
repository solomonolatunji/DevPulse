import { Stack } from 'expo-router';

import DefaultStackLayout from '@/components/nav/DefaultStackLayout';

export default function SettingsLayout() {
  return (
    <DefaultStackLayout screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="theme" />
      <Stack.Screen name="widgets" />
      <Stack.Screen name="user-agents" />
      <Stack.Screen name="data-dumps" />
    </DefaultStackLayout>
  );
}
