import { StyleSheet, View } from 'react-native';

import { useRouter } from 'expo-router';

import { useTheme } from '@/hooks';
import { useGoalMutation } from '@/queries';
import { scheduleGoalReminders } from '@/utilities';

import { GoalForm, type GoalSubmissionData } from '@goals/components/GoalForm';

export default function CreateGoalScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { createGoal } = useGoalMutation();

  const handleSubmit = async (data: GoalSubmissionData) => {
    try {
      await createGoal.mutateAsync(data);
      await scheduleGoalReminders(
        data.title,
        data.seconds / 3600,
        data.delta || 'day',
      );
      router.back();
    } catch (error) {
      console.error('Failed to create goal:', error);
    }
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <GoalForm onSubmit={handleSubmit} isLoading={createGoal.isPending} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
