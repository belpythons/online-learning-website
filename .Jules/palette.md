## 2026-04-11 - Accessibility: Missing ARIA labels on icon-only buttons
**Learning:** Found a recurring pattern in the project where custom components utilizing icon-only buttons (like mobile menu toggles, sidebar toggles, forum like buttons, and toast close buttons) lacked `aria-label`s. This indicates a gap in accessibility standardization across custom UI components.
**Action:** When implementing new custom UI components or reviewing existing ones, always check for icon-only interactive elements and ensure they have an `aria-label` to maintain screen reader accessibility.
