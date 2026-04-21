## 2024-10-24 - Memoizing Derived Data Arrays
**Learning:** Client-side data filtering in list view pages (e.g., Forum.jsx, Documentaries.jsx, Roadmap.jsx) frequently performs expensive recalculations on every render, causing unnecessary performance overhead.
**Action:** Always prioritize wrapping derived arrays with `useMemo` hooks when performing client-side data filtering and sorting, ensuring appropriate dependency arrays are used.
