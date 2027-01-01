# DevPulse Mobile App Engineering Rules

Cross-platform iOS and Android WakaTime analytics app built with Expo SDK 58+, React Native 0.88, TypeScript, and Expo Router.

Read the exact versioned docs at https://docs.expo.dev/versions/v58.0.0/ before making SDK-level changes.

## Tech Stack

- Routing: Expo Router (`src/app/`)
- Server & Client State: TanStack Query + Zustand (`AsyncStorage` persistence)
- Forms & Validation: `react-hook-form` + Zod v4
- Widgets & Live Activities: Voltra v2 (`@use-voltra/ios`, `@use-voltra/ios-client`, `@use-voltra/android`, `@use-voltra/android-client`) with widget entry files in `widgets/`
- Telemetry: `@sentry/react-native` v8 + `posthog-react-native` v5
- Animations & Sheets: `react-native-reanimated`, `react-native-gesture-handler`, `@gorhom/bottom-sheet`
- Feedback & Security: `sonner-native`, `expo-secure-store`, `expo-haptics`, `expo-web-browser`

## Folder Structure

- `src/api/` — HTTP client (`http.ts`, `api.ts`) and typed API modules (`auth-api.ts`, `waka-api.ts`)
- `src/app/` — Thin Expo Router route files only (re-exporting screens from `src/features/*/screens/`)
- `src/components/` — Shared UI (`ui/`, `layout/`, `nav/`, `charts/`, `stats/`, `share/`, `skeletons/`)
- `src/constants/` — App constants & OAuth config (`auth.ts`)
- `src/enums/` — Shared TypeScript enums
- `src/features/<feat>/` — Self-contained feature modules (`components/`, `screens/`, `schemas/`, `utilities/`, `index.ts`)
- `src/hooks/` — Reusable UI/device hooks
- `src/interfaces/` — Shared TypeScript interfaces and ambient `*.d.ts` files
- `src/lib/` — Infrastructure services (background sync, notifications, settings, telemetry)
- `src/providers/` — App providers (`Providers.tsx`, `ThemeContext.tsx`, `LeaderboardContext.tsx`)
- `src/queries/` — TanStack Query hooks
- `src/store/` — Zustand client stores
- `src/theme/` — Design tokens, palettes, and shared styles
- `src/utilities/` — Pure helper utilities (always `utilities/`, never `utils/`)
- `widgets/` — Voltra v2 iOS & Android widget definitions (referenced by `app.json`)

## ESLint-Enforced Architectural Rules

- **File Length (`max-lines: 450`):** Every `src/**/*.{ts,tsx}` file must stay at or below 450 lines. Extract subcomponents, hooks, or helpers before hitting the limit.
- **Thin Route Files:** `src/app/` files compose screens from `src/features/` and must never import `StyleSheet` or `styles` modules.
- **One-Way Dependencies:** Shared modules (`src/api`, `src/components`, `src/constants`, `src/enums`, `src/hooks`, `src/interfaces`, `src/lib`, `src/providers`, `src/queries`, `src/store`, `src/theme`, `src/utilities`) must never import from `src/features/*` or `@<feature>/*`.
- **Feature Isolation:** Features must never import from other features. Lift shared code to `src/`.
- **Import Order & Cycles:** Follow strict `import/order` grouping and keep zero circular dependencies (`npm run check:cycles`).
- **Restricted APIs:** Never use `Alert.alert` (use `BottomSheet`) or deprecated `ImagePicker.MediaTypeOptions`.

## WakaTime OAuth Notes

- OAuth scopes in `src/constants/auth.ts` include `email`, `read_stats`, `read_stats.editors`, `read_summaries`, `read_goals`, `write_goals`, `read_heartbeats`, `read_orgs`, and `read_private_leaderboards`.
- Existing users signed in before scope additions must re-authenticate to grant the new permissions.

## Verification

```bash
npm run typecheck
npm run lint
npm run check:cycles
npm run format:check
npm test
npx expo-doctor
```
