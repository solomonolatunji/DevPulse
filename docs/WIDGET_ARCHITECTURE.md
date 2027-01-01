# Widget Architecture (Voltra v2)

DevPulse uses **stable payload-driven Voltra v2 widgets** (`updateWidget` on iOS, `updateAndroidWidget` on Android) paired with an in-app **Widget Studio** (`Settings → Widgets & Live Activity`) for customization without experimental Dynamic Widget fragility.

## Folder Structure

```text
widgets/
├── index.tsx                        # Cross-platform sync orchestrator
├── shared/
│   ├── widget.constants.ts          # IDs, deep links, default config, hero metric resolver
│   └── widget.interface.ts          # Shared WidgetStatsData & WidgetConfig contracts
├── ios/
│   ├── DailyStatsWidgetIOS.tsx      # Variant map builder for all 6 families
│   ├── SmallWidgetIOS.tsx           # Hero metric + Gauge ring
│   ├── MediumWidgetIOS.tsx          # Hero + 7-day BarMark trend / top projects
│   ├── LargeWidgetIOS.tsx           # Hero + 7-day BarMark + SectorMark donut + projects
│   ├── LockScreenWidgetsIOS.tsx     # accessoryCircular, accessoryRectangular, accessoryInline
│   ├── LiveActivityIOS.tsx          # Dynamic Island & Lock Screen banner (Voltra.Timer)
│   └── initial-state.ios.tsx        # Build-time initial snapshot referenced by app.json
└── android/
    ├── DailyStatsWidgetAndroid.tsx  # Size variant builder (170x170, 330x170, 330x330)
    ├── CompactWidgetAndroid.tsx     # Hero + ArcProgressIndicator + AndroidDynamicColors
    ├── WideWidgetAndroid.tsx        # Hero + 7-day BarMark trend / top projects
    ├── LargeWidgetAndroid.tsx       # Hero + 7-day BarMark + SectorMark donut + projects
    └── initial-state.android.tsx    # Build-time initial snapshot referenced by app.json
```

## Customization (Widget Studio)

Preferences are stored in `src/lib/settings.service.ts` (`widgetConfig`) and pushed immediately on sync:
- **Primary metric:** `today_time`, `goal_progress`, `top_project`, `ai_percent`
- **Surface style:** `brand_accent` (DevPulse theme palette) or `dynamic_system` (iOS `GlassContainer` / Android `AndroidDynamicColors`)
- **Section toggles:** 7-day trend chart, language donut, top projects
- **Live surfaces:** iOS Live Activity & Dynamic Island, Android Promoted Ongoing Notification (`AndroidOngoingNotification`)
