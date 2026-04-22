## 2024-10-24 - Client-side Filtering Performance Anti-Pattern
**Learning:** The application frequently performs client-side data filtering and sorting in list view pages, which causes expensive recalculations on every render when not memoized.
**Action:** Always wrap derived arrays with `useMemo` hooks in list view components to prevent unnecessary recalculations and re-renders.