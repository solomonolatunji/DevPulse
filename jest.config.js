module.exports = {
  preset: 'jest-expo',
  moduleNameMapper: {
    '^@assets/(.*)$': '<rootDir>/assets/$1',
    '^@widgets$': '<rootDir>/widgets/index.tsx',
    '^@widgets/(.*)$': '<rootDir>/widgets/$1',
    '^@auth/(.*)$': '<rootDir>/src/features/auth/$1',
    '^@dashboard/(.*)$': '<rootDir>/src/features/dashboard/$1',
    '^@devs/(.*)$': '<rootDir>/src/features/devs/$1',
    '^@goals/(.*)$': '<rootDir>/src/features/goals/$1',
    '^@leaderboard/(.*)$': '<rootDir>/src/features/leaderboard/$1',
    '^@projects/(.*)$': '<rootDir>/src/features/projects/$1',
    '^@settings/(.*)$': '<rootDir>/src/features/settings/$1',
    '^@stats/(.*)$': '<rootDir>/src/features/stats/$1',
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testMatch: ['**/?(*.)+(test).[tj]s?(x)'],
};
