# Specification: Global UI Polish & De-clutter

## 1. Overview
The goal of this track is to refine the entire application's UI/UX to feel more "natural", professional, and less cluttered. This involves simplifying visual elements, reducing "glassmorphism" noise (excessive borders), unifying typography, and improving the flow of the Onboarding and Main Dashboard screens.

## 2. Goals
- **De-clutter Onboarding (`modal.tsx`):** Simplify the "Set Intent" flow, reduce visual noise, and improve focus on the primary action.
- **Polish Dashboard (`index.tsx`):** Reduce card density, simplify charts, and improve hierarchy.
- **Refine History (`log.tsx`):** Clean up the data visualization and controls.
- **System-wide Polish:** Unify spacing, borders, and colors to create a cohesive "Obsidian" feel without excessive visual artifacts.

## 3. Design Principles
- **Less is More:** Remove unnecessary borders and backgrounds. Use whitespace (negative space) to define hierarchy.
- **Subtlety:** Gradients should be accents, not overwhelming.
- **Clarity:** Typography should be legible and hierarchical.
- **Native Feel:** Interactions should feel grounded (haptics, hit slops).

## 4. Specific Changes
### Onboarding
- Remove the complex background blur blobs or make them very subtle.
- Simplify the "Step" indicator.
- Make the "Intent" input the clear focal point.
- Redesign "Quick Starts" to be less visually heavy.

### Dashboard
- Simplify the "Focus Score" card.
- Reduce the contrast of borders (`white/10` -> `white/5` or none).
- Ensure the bottom "Start Focus" button integrates better with the layout.

### History
- Simplify the Area Chart (remove excessive grid lines).
- Polish the Segmented Control (Week/Month/Year).
