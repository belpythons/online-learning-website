## 2025-02-14 - Navbar Accessibility Enhancements
**Learning:** Interactive disclosure widgets (dropdowns, mobile menus) and icon-only buttons often lack proper ARIA attributes (`aria-expanded`) and explicit keyboard focus rings, making them difficult for screen reader and keyboard users to navigate.
**Action:** Always include `aria-expanded` on elements that toggle visibility of other content, and add explicit `focus-visible` utility classes to interactive elements to ensure clear keyboard accessibility.
