## 2024-04-07 - Add ARIA Labels to Icon-Only Navigation Buttons
**Learning:** Icon-only navigation buttons like mobile menus and sidebars are often missing `aria-label`s, making them inaccessible to screen readers. React state variables (like `isOpen`) can be used to dynamically toggle labels (e.g., "Open menu" / "Close menu") to provide accurate context.
**Action:** Always verify that buttons lacking visible text, particularly those controlling layout states or mobile navigation, include an explicit `aria-label`. Use dynamic labels when the state changes.
