# Testing Guide

DevPulse uses **Vitest** (`vitest.config.mts`) with **`vitest-expo`** (Expo SDK 58 / React Native 0.88).

## Commands

```bash
npm test         # Single CI-style run (vitest run)
npm run test:watch
```

## Conventions

- Place unit tests under `tests/*.test.{ts,tsx}`.
- Import test helpers explicitly from `vitest` (`import { describe, expect, it, vi } from 'vitest';`).
- Path aliases (`@/*`, `@widgets/*`, `@assets/*`, `@<feature>/*`) match `tsconfig.json`.
