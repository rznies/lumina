# Specification: Enhance Focus Engine UI with NativeWind v5

## 1. Overview
This track aims to finalize the "Focus Engine" (Timer) screen by fully leveraging NativeWind v5 for styling, ensuring consistency with the "Obsidian" dark mode theme and "Sunset" gradient accents defined in the product guidelines. It involves refining the `FocusRing` component, the main timer display, and the session controls.

## 2. Goals
- Fully migrate `app/(tabs)/two.tsx` (Focus Screen) to NativeWind v5.
- Implement the "Obsidian" theme with "Sunset" accents for the timer interface.
- Ensure the `FocusRing` component visually matches the high-contrast, data-heavy design language.
- Verify responsive layout and safe area handling.

## 3. User Stories
- As a user, I want a visually engaging timer that clearly shows my remaining focus time.
- As a user, I want intuitive controls to start, pause, and stop my focus session.
- As a user, I want to see visual feedback (glow, gradient) indicating the active state of the timer.

## 4. Technical Requirements
- **Styling:** Use NativeWind v5 classes for all layout and typography.
- **Components:** Refactor `FocusRing.tsx` to accept theme colors/props but use internal styling consistent with the app theme.
- **State:** Ensure `useFocusTimer` hook integration works seamlessly with the UI.
- **Assets:** Use `lucide-react-native` for icons (`Play`, `Pause`, `Square`).

## 5. Non-Functional Requirements
- **Performance:** Animations (ring progress, glow) must be 60fps.
- **Accessibility:** Timer controls must be accessible with proper hit slops and labels.
