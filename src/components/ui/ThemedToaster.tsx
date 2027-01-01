import { Toaster } from 'sonner-native';

import { useTheme } from '@/hooks/useTheme';

export const ThemedToaster = () => {
  const { isDark } = useTheme();

  return <Toaster theme={isDark ? 'dark' : 'light'} />;
};
