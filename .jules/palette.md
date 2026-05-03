## 2025-02-23 - Missing State and Focus on Navigation Widgets
**Learning:** Global navigation interactive widgets in this app frequently lack state communication (`aria-expanded`) and explicit keyboard focus visibility (`focus-visible` rings).
**Action:** Always verify `aria-expanded` for dropdowns/mobile menus and apply `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500` for icon-only interactive elements across the application.
