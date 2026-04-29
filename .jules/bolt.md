## 2024-04-29 - Missing Memoization in Derived Arrays

**Learning:** Derived arrays created during component render using `.filter()` (e.g. `filteredPosts` in `Forum.jsx` and similar ones in `Documentaries.jsx` and `Roadmap.jsx`) were not wrapped in `useMemo`. This caused expensive recalculations on every render, especially noticeable on list view pages with frequent client-side data filtering.

**Action:** Wrap derived arrays with `useMemo` hooks, ensuring the dependency array includes all variables used inside the calculation. Also ensure that locally defined arrays used as dependencies are also memoized or moved outside the component body to avoid breaking referential equality.
