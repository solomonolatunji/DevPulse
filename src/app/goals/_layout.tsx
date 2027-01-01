import { Stack } from 'expo-router';

import DefaultStackLayout from '@/components/nav/DefaultStackLayout';

export default function GoalsLayout() {
  return (
    <DefaultStackLayout>
      <Stack.Screen name="create" options={{ title: 'Create Goal' }} />
      <Stack.Screen name="[id]" options={{ title: 'Edit Goal' }} />
    </DefaultStackLayout>
  );
}
