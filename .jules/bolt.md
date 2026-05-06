## 2024-05-06 - Component Optimizations
**Learning:** Re-renders can be expensive if static arrays (e.g., config arrays) are defined inside the component body, as they break referential equality for `useMemo` dependencies and cause recalculations on every render.
**Action:** Always move static arrays and helper functions outside the component body when possible, and consistently wrap derived arrays (like client-side filtered lists) with `useMemo` to prevent expensive recalculations and unnecessary re-renders.
