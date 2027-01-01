import { Stack } from 'expo-router';

import DefaultStackLayout from '@/components/nav/DefaultStackLayout';

export default function UserLayout() {
  return (
    <DefaultStackLayout screenOptions={{ headerShown: false }}>
      <Stack.Screen name="[id]" />
    </DefaultStackLayout>
  );
}
