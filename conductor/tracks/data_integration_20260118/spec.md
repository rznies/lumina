# Specification: App-Wide Data Integration & Consistency

## 1. Overview
The goal of this track is to replace the hardcoded "mock" data in the Dashboard and History screens with real data stored in the local SQLite database. It also ensures that the "Intent" set during onboarding is correctly passed to the Focus timer and recorded in the session history.

## 2. Goals
- **Real Data:** Dashboard and History screens must display actual session data.
- **State Flow:** "Intent" from `modal.tsx` must persist to `two.tsx` (Focus).
- **Consistency:** Handle empty states (no sessions yet) gracefully.

## 3. Data Requirements
### Database (`utils/database.ts`)
Needs new aggregation functions:
- `getDailyStats()`: Returns total duration and count for the current day.
- `getWeeklyStats()`: Returns daily totals for the last 7 days (for charts).
- `getRecentSessions(limit)`: Returns list of recent sessions.

### State Management
- A lightweight global store (Context or Zustand) to hold the "Current Session" configuration (Task Name/Intent) so `modal.tsx` can set it and `two.tsx` can read it. *Decision: Use React Context `SessionContext` for simplicity.*

## 4. User Flows
1.  **Onboarding:** User types "Finish Report" -> Click "Start" -> App navigates to Focus Tab -> Focus Timer shows "Intent: Finish Report".
2.  **Completion:** User finishes timer -> Data saved to DB -> User goes to Dashboard -> Dashboard updates "Focus Time" and "Streak".
