# Implementation Plan - Global UI Polish & De-clutter

## Phase 1: Design System & Onboarding Refactor [checkpoint: d888193]
- [x] Task: Design System Refinement
    - [x] Update `app/global.css` to refine colors (softer glass borders).
    - [x] Create/Update shared wrapper components in `components/tw` if needed to enforce cleaner styles (e.g., a standard `GlassCard` that isn't too noisy).
- [x] Task: Refactor Onboarding (`app/modal.tsx`)
    - [x] Remove excessive background noise.
    - [x] Simplify "Set Intent" input to be cleaner.
    - [x] Redesign "Quick Starts" as a horizontal scroll or simpler grid.
    - [x] Improve "Continue" button placement.
- [ ] Task: Conductor - User Manual Verification 'Design System & Onboarding' (Protocol in workflow.md)

## Phase 2: Dashboard Cleanup [checkpoint: b665e76]
- [x] Task: Refactor Dashboard (`app/(tabs)/index.tsx`)
    - [x] Simplify "Focus Score" card (reduce visual elements).
    - [x] Reduce border opacity on all cards.
    - [x] Polish "Peak Productivity" chart (simpler lines).
    - [x] Fix bottom action button spacing/layout.
- [ ] Task: Conductor - User Manual Verification 'Dashboard Cleanup' (Protocol in workflow.md)

## Phase 3: History & Log Polish [checkpoint: 097c64b]
- [x] Task: Refactor History (`app/(tabs)/log.tsx`)
    - [x] Polish Segmented Control (Week/Month/Year) to look more native/clean.
    - [x] Simplify Charts (reduce grid lines).
    - [x] Clean up "Recent Sessions" list items.
- [ ] Task: Conductor - User Manual Verification 'History Polish' (Protocol in workflow.md)

## Phase 4: Final Review [checkpoint: 3d05b57]
- [x] Task: Global Consistency Check
    - [x] Walk through the entire app flow.
    - [x] Ensure all screens share the same "feel" (typography, spacing).
    - [x] Verify Safe Area handling on all screens.
- [ ] Task: Conductor - User Manual Verification 'Final Review' (Protocol in workflow.md)
