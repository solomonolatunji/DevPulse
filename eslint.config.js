const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const eslintPluginPrettierRecommended = require('eslint-plugin-prettier/recommended');

const FEATURES = [
  'auth',
  'dashboard',
  'devs',
  'goals',
  'leaderboard',
  'projects',
  'settings',
  'stats',
];

const ALL_FEATURE_ALIAS_GLOBS = FEATURES.map((feat) => `@${feat}/**`);
const FEATURE_IMPORT_GROUP = `{${FEATURES.map((feat) => `@${feat}`).join(',')}}/**`;

module.exports = defineConfig([
  {
    ignores: [
      'dist/*',
      '.expo/*',
      'node_modules/*',
      'android/*',
      'ios/*',
      'scripts/*',
      'eslint.config.js',
      'babel.config.js',
      'metro.config.js',
      'jest.config.js',
    ],
  },
  ...expoConfig,
  eslintPluginPrettierRecommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'max-lines': [
        'error',
        { max: 450, skipBlankLines: false, skipComments: false },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
            'object',
            'type',
          ],
          pathGroups: [
            {
              pattern: 'react',
              group: 'external',
              position: 'before',
            },
            {
              pattern: 'react-native',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '{expo,expo-*,@expo/**}',
              group: 'external',
              position: 'after',
            },
            {
              pattern: '@/providers{,/**}',
              group: 'internal',
              position: 'before',
            },
            {
              pattern: '@/queries{,/**}',
              group: 'internal',
            },
            {
              pattern: '@/features/**',
              group: 'internal',
              position: 'after',
            },
            {
              pattern: FEATURE_IMPORT_GROUP,
              group: 'internal',
              position: 'after',
            },
            {
              pattern: '@/**',
              group: 'internal',
            },
          ],
          pathGroupsExcludedImportTypes: ['react', 'react-native'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'no-restricted-properties': [
        'error',
        {
          property: 'MediaTypeOptions',
          message:
            "ImagePicker.MediaTypeOptions is deprecated; use mediaTypes: ['images'] instead.",
        },
        {
          object: 'Alert',
          property: 'alert',
          message: 'Use a BottomSheet modal instead of Alert.alert.',
        },
      ],
    },
  },
  {
    files: ['src/app/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-native',
              importNames: ['StyleSheet'],
              message:
                'src/app/ route files must not import StyleSheet; move styling to features/*/screens/ or components/.',
            },
          ],
          patterns: [
            {
              group: ['**/*.styles', '**/styles', '**/styles.*'],
              message:
                'src/app/ route files must not import style files; render screen components from features/ instead.',
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      'src/api/**/*.{ts,tsx}',
      'src/components/**/*.{ts,tsx}',
      'src/constants/**/*.{ts,tsx}',
      'src/enums/**/*.{ts,tsx}',
      'src/hooks/**/*.{ts,tsx}',
      'src/interfaces/**/*.{ts,tsx}',
      'src/lib/**/*.{ts,tsx}',
      'src/providers/**/*.{ts,tsx}',
      'src/queries/**/*.{ts,tsx}',
      'src/store/**/*.{ts,tsx}',
      'src/theme/**/*.{ts,tsx}',
      'src/utilities/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/**', ...ALL_FEATURE_ALIAS_GLOBS],
              message:
                'Shared src/ modules must not import from features/; keep shared dependencies flowing one way.',
            },
          ],
        },
      ],
    },
  },
  ...FEATURES.map((feat) => ({
    files: [`src/features/${feat}/**/*.{ts,tsx}`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/**',
                ...FEATURES.filter((other) => other !== feat).map(
                  (other) => `@${other}/**`,
                ),
              ],
              message: `Features must be self-contained: "${feat}" cannot import from another feature. Lift shared code to src/ instead.`,
            },
          ],
        },
      ],
    },
  })),
  {
    files: ['src/enums/**/*.ts'],
    rules: {
      '@typescript-eslint/no-redeclare': 'off',
    },
  },
  {
    files: ['src/store/**/*.{ts,tsx}', 'src/features/*/store/**/*.{ts,tsx}'],
    rules: {
      'import/no-cycle': ['error', { maxDepth: 6, ignoreExternal: true }],
    },
  },
]);
