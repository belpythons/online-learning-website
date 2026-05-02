## 2025-05-02 - Memoization and Static Variable Performance Tuning

**Learning:** Static arrays/objects created inside functional components are recreated on every render. If these variables are passed to hooks like `useMemo` as dependencies or used in complex derived data like array filter checks, they force recalculations constantly. Filtering logic over lists of elements should ideally be wrapped inside a `useMemo` so that complex derivation is bypassed unless properties that alter its output are affected.

**Action:** Whenever identifying performance bottlenecks in a React component dealing with array iterations or list rendering, move static configurations/arrays outside the component. Use `useMemo` to cache large or frequent derivations that only depend on certain data sets to prevent costly evaluations on every rerender triggered by non-related states.
