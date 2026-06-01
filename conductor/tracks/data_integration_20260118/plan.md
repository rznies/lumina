# Implementation Plan - App-Wide Data Integration & Consistency

## Phase 1: State Management & Onboarding Flow
- [ ] Task: Create Session Context
    - [ ] Create `components/Store.tsx` (or `context/SessionContext.tsx`) to hold `currentIntent`.
    - [ ] Wrap app in Provider.
- [ ] Task: Connect Onboarding
    - [ ] Update `app/modal.tsx` to set `currentIntent` in Context before navigation.
- [ ] Task: Connect Focus Screen
    - [ ] Update `app/(tabs)/two.tsx` and `useFocusTimer` to read/use `currentIntent` from Context (or persist it to AsyncStorage alongside the timer state).
- [ ] Task: Conductor - User Manual Verification 'State Management' (Protocol in workflow.md)

## Phase 2: Database Layer Enhancement
- [ ] Task: Update Database Utils
    - [ ] Implement `getDailyStats()`.
    - [ ] Implement `getWeeklyStats()`.
    - [ ] Implement `getStreaks()` (Optional, basic logic).
- [ ] Task: Create Data Hooks
    - [ ] Create `hooks/useDashboardData.ts`.
    - [ ] Create `hooks/useHistoryData.ts`.
- [ ] Task: Conductor - User Manual Verification 'Database Layer' (Protocol in workflow.md)

## Phase 3: Dashboard Integration
- [ ] Task: Integrate Dashboard (`app/(tabs)/index.tsx`)
    - [ ] Use `useDashboardData` to populate Focus Score (calc logic?), Streak, Focus Time.
    - [ ] Populate "Recent Sessions" list (limit 1 or 2).
    - [ ] Handle "Loading" state (skeleton or spinner).
- [ ] Task: Conductor - User Manual Verification 'Dashboard Integration' (Protocol in workflow.md)

## Phase 4: History Integration
- [ ] Task: Integrate History (`app/(tabs)/log.tsx`)
    - [ ] Use `useHistoryData` to populate Charts and Lists.
    - [ ] Implement simple filtering for Week (default) vs Month (agg).
- [ ] Task: Conductor - User Manual Verification 'History Integration' (Protocol in workflow.md)
