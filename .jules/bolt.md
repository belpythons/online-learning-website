## 2025-02-20 - Fix Unnecessary Re-renders in Lists
**Learning:** In list view components like Documentaries, expensive array filtering operations were being executed directly inside the component body, causing them to be recalculated on every render.
**Action:** Moved static array definitions (`categories`, `externalResources`) outside the component body and wrapped derived arrays (`filteredResources`) with `useMemo` hooks.
