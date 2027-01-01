# WakaTime API Reference

Base URL: `https://api.wakatime.com/api/v1` (configured via `EXPO_PUBLIC_WAKATIME_API_BASE_URL`).

## OAuth 2.0 Scopes (`src/constants/auth.ts`)

| Scope                       | Used For                               |
| --------------------------- | -------------------------------------- |
| `email`                     | Account profile info                   |
| `read_stats`                | Stats, insights, all-time totals       |
| `read_stats.editors`        | Connected IDE plugins (`user_agents`)  |
| `read_summaries`            | Daily summaries & `status_bar/today`   |
| `read_goals`                | Listing & reading coding goals         |
| `write_goals`               | Creating, updating, and deleting goals |
| `read_heartbeats`           | Durations, heartbeats, project commits |
| `read_orgs`                 | Organizations & organization stats     |
| `read_private_leaderboards` | Private leaderboards & rankings        |

> Existing users signed in before scope additions must re-authenticate to grant newly added scopes.

## Endpoints Used by DevPulse (`src/api/waka-api.ts`)

### User & Profile

- `GET /users/current` — Current user profile.
- `GET /users/current/all_time_since_today` — Cumulative lifetime coding time.
- `GET /users/current/machine_names` — Tracked workstation names.
- `GET /users/current/user_agents` — IDE plugins/extensions and last heartbeat timestamp (`read_stats.editors`).

### Stats, Summaries & Status Bar

- `GET /users/current/status_bar/today` — Cached today summary tailored for widgets and quick dashboard refreshes.
- `GET /users/current/stats/{range}` — Stats breakdown. `{range}` supports presets (`last_7_days`, `last_30_days`, `last_6_months`, `last_year`, `all_time`), calendar years (`YYYY`), and calendar months (`YYYY-MM`).
- `GET /users/current/stats/{range}?project={name}` — Project-scoped stats.
- `GET /users/current/summaries?start=YYYY-MM-DD&end=YYYY-MM-DD` — Daily summaries over a date range.
- `GET /users/current/insights/{type}/{range}` — Analytical insights (`stats`, `weekdays`, `days`, `ai_days`, `best_day`, `daily_average`, `projects`, `languages`, `editors`, `categories`, `machines`, `operating_systems`).

### Sessions, Projects & Commits

- `GET /users/current/durations?date=YYYY-MM-DD` — Grouped coding duration blocks for a day.
- `GET /users/current/heartbeats?date=YYYY-MM-DD` — Raw heartbeats (includes optional `ai_line_changes`, `human_line_changes`, `ai_input_tokens`, `ai_output_tokens`, `ai_session`).
- `GET /users/current/projects` — Paginated project list.
- `GET /users/current/projects/{project}/commits` — Commit-level time breakdown.

### Goals

- `GET /users/current/goals` — List goals (`read_goals`).
- `POST /users/current/goals` — Create goal (`write_goals`).
- `PUT /users/current/goals/{id}` — Update goal (`write_goals`).
- `DELETE /users/current/goals/{id}` — Delete goal (`write_goals`).

### Leaderboards & Organizations

- `GET /leaders` — Public leaderboards (`language`, `country_code`, `page`, `board_type=time|ai`).
- `GET /users/current/private_leaderboards` — List private leaderboards (`read_private_leaderboards`).
- `GET /users/current/private_leaderboards/{id}` — Private leaderboard rankings (`page`).
- `GET /users/current/organizations` — List organizations (`read_orgs`).
- `GET /users/current/organizations/{orgId}/stats/{range}` — Organization stats (`read_orgs`).

### Metadata & Data Exports

- `GET /program_languages` — Language metadata & colors.
- `GET /editors` — Editor metadata & colors.
- `GET /users/current/data_dumps` — List data export archives.
- `POST /users/current/data_dumps` — Trigger background export (`type`: `daily` | `heartbeats`, `email_when_finished`).

## Security Note

`EXPO_PUBLIC_WAKATIME_APP_SECRET` is currently bundled in the mobile client (`src/utilities/config.ts`) for OAuth token exchange. Consider moving token exchange/refresh behind a lightweight backend proxy if deploying broadly.
