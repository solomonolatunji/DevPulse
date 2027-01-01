import { Stack } from 'expo-router';

import DefaultStackLayout from '@/components/nav/DefaultStackLayout';

export default function StatsLayout() {
  return (
    <DefaultStackLayout screenOptions={{ headerShown: false }}>
      <Stack.Screen name="numbers" />
      <Stack.Screen name="daily" />
      <Stack.Screen name="sessions" />
      <Stack.Screen name="ai" />
      <Stack.Screen name="health" />
    </DefaultStackLayout>
  );
}
