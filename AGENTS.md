# DevPulse Mobile App Engineering Rules

Cross-platform iOS and Android WakaTime analytics app built with Expo SDK 58+, React Native 0.88, TypeScript, and Expo Router.

Read the exact versioned docs at https://docs.expo.dev/versions/v58.0.0/ before making SDK-level changes.

## Tech Stack

- Routing: Expo Router (`src/app/`)
- Server & Client State: TanStack Query + Zustand (`AsyncStorage` persistence)
- Forms & Validation: `react-hook-form` + Zod v4
- Widgets & Live Surfaces: Voltra v2 (`@use-voltra/ios`, `@use-voltra/ios-client`, `@use-voltra/android`, `@use-voltra/android-client`) with platform widget folders in `widgets/`
- Telemetry: `@sentry/react-native` v8 + `posthog-react-native` v5
- Linting & Formatting: **Oxlint** (`.oxlintrc.json`) + **Oxfmt** (`.oxfmtrc.json`)
- Testing: **Vitest** (`vitest.config.mts`) + `vitest-expo@58`

## Folder Structure

- `src/api/` — HTTP client (`http.ts`, `api.ts`) and typed API modules (`auth-api.ts` → `authApi`, `waka-api.ts` → `wakaApi`)
- `src/app/` — Thin Expo Router route files; leaf routes re-export screens from `src/features/*/screens/`, while layouts and entry/error routes provide routing and bootstrap glue.
- `src/components/` — Shared UI (`ui/`, `layout/`, `nav/`, `charts/`, `stats/`, `share/`, `skeletons/`)
- `src/constants/` — App constants & OAuth config (`auth.ts` → `AUTH_CONFIG`, kebab-case files)
- `src/enums/` — Shared TypeScript enums (`*.enum.ts`)
- `src/features/<feat>/` — Self-contained feature modules (`components/`, `screens/`, `schemas/`, `utilities/`, `index.ts`)
- `src/hooks/` — Reusable UI/device hooks (`use-*.ts`)
- `src/interfaces/` — Shared TypeScript interfaces (`WakaTimeUser`, etc.) and ambient `*.d.ts` files
- `src/lib/` — Infrastructure services (background sync, Voltra ongoing notifications, settings, telemetry)
- `src/providers/` — App providers (`Providers.tsx`, `ThemeContext.tsx`, `LeaderboardContext.tsx`)
- `src/queries/` — TanStack Query hooks (`use-*.ts`)
- `src/store/` — Zustand client stores (`*.store.ts`)
- `src/theme/` — Design tokens, palettes, and shared styles (kebab-case)
- `src/utilities/` — Pure helper utilities (always `utilities/`, never `utils/`, kebab-case)
- `widgets/` — Voltra v2 widgets (`shared/`, `ios/`, `android/`, `index.tsx`)

## Naming Conventions

- **PascalCase** for React components, screens, providers, and widget components.
- **kebab-case** for all non-component files (`use-theme.ts`, `auth.store.ts`, `widget-stats.ts`, `operating-systems.ts`).
- Consistent exported symbols: `wakaApi`, `authApi`, `AUTH_CONFIG`, `WakaTimeUser`.

## Oxlint-Enforced Architectural Rules

- **File Length (`max-lines: 450`):** Every `src/**/*.{ts,tsx}` file must stay at or below 450 lines.
- **Thin Route Files:** `src/app/` files must never import `StyleSheet` or `styles` modules.
- **One-Way Dependencies:** Shared modules under `src/` must never import from `src/features/*` or `@<feature>/*` aliases.
- **Feature Isolation:** Features must never import from other features via aliases (`@<other>/*` or `@/features/*`); avoid relative cross-feature imports too. Lift shared code to `src/`.
- **Restricted APIs:** Never use `Alert.alert` (use `BottomSheet`) or deprecated `ImagePicker.MediaTypeOptions`.
- **Zero Circular Dependencies:** Keep `npm run check:cycles` clean.

## WakaTime OAuth Notes

- OAuth scopes in `src/constants/auth.ts` (`AUTH_CONFIG.scopes`) include `email`, `read_stats`, `read_stats.editors`, `read_summaries`, `read_goals`, `write_goals`, `read_heartbeats`, `read_orgs`, and `read_private_leaderboards`.
- Existing users signed in before scope additions must re-authenticate to grant the new permissions.

## Verification

```bash
npm run typecheck
npm run lint
npm run format:check
npm run check:cycles
npm test
npx expo-doctor
```
