## 2024-04-30 - Enhance global navbar accessibility and focus states
**Learning:** Explicit `aria-expanded` attributes and high-visibility focus rings are critical for keyboard navigation accessibility in global site navigation, especially for icon-only elements.
**Action:** Always include `aria-expanded` on interactive disclosure widgets and enforce explicit `focus-visible` styles (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500`) for all icon-only buttons.
