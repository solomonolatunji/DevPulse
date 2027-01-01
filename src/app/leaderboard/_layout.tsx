import { Stack } from 'expo-router';

import DefaultStackLayout from '@/components/nav/DefaultStackLayout';

export default function LeaderboardLayout() {
  return (
    <DefaultStackLayout screenOptions={{ headerShown: false }}>
      <Stack.Screen name="[id]" />
    </DefaultStackLayout>
  );
}
