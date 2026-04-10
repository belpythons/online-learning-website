## 2026-04-10 - Array Filter String Operations
**Learning:** Extracting string operations (like `.toLowerCase()`) out of `Array.prototype.filter()` loops reduces complexity from O(N) to O(1), preventing massive recalculations on each render. Memoization ensures filtering logic runs only when dependencies change.
**Action:** Always pre-compute static string modifications before iterating and wrap expensive array filtering/sorting in `useMemo` in React components to eliminate redundant re-renders.
