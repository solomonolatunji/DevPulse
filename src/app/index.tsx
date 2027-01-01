import { Redirect } from 'expo-router';

import { InitialLoader } from '@/components/ui/InitialLoader';
import { useAuthStore } from '@/store/useAuthStore';

export default function Index() {
  const { isAuthenticated, hasHydrated } = useAuthStore();

  if (!hasHydrated) {
    return <InitialLoader />;
  }

  return (
    <>
      <InitialLoader />
      {isAuthenticated ? (
        <Redirect href="/(tabs)" />
      ) : (
        <Redirect href="/auth" />
      )}
    </>
  );
}
