import path from 'node:path';

import { vitestExpo } from 'vitest-expo';
import { defineConfig } from 'vitest/config';

const rootDir = import.meta.dirname;

export default defineConfig({
  plugins: [vitestExpo()],
  resolve: {
    alias: {
      '@assets': path.resolve(rootDir, 'assets'),
      '@widgets': path.resolve(rootDir, 'widgets'),
      '@auth': path.resolve(rootDir, 'src/features/auth'),
      '@dashboard': path.resolve(rootDir, 'src/features/dashboard'),
      '@devs': path.resolve(rootDir, 'src/features/devs'),
      '@goals': path.resolve(rootDir, 'src/features/goals'),
      '@leaderboard': path.resolve(rootDir, 'src/features/leaderboard'),
      '@projects': path.resolve(rootDir, 'src/features/projects'),
      '@settings': path.resolve(rootDir, 'src/features/settings'),
      '@stats': path.resolve(rootDir, 'src/features/stats'),
      '@': path.resolve(rootDir, 'src'),
    },
  },
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
  },
});
