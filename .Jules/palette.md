## 2025-04-04 - Strict Dependencies Rule
**Learning:** During accessibility updates, a Vite/PostCSS error incorrectly suggested updating build tools (`@tailwindcss/postcss`). This violated constraints regarding changing the core dependency or build layer.
**Action:** Always ignore unrelated build tool warnings or dependency issues when solving UX/accessibility problems unless directly required. Never modify core package files like `package.json`, `pnpm-lock.yaml`, or `postcss.config.js` while working on UI improvements.
