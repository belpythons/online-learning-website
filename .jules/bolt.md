## 2024-04-19 - Client-side Filtering Performance
**Learning:** This React codebase heavily relies on client-side filtering and sorting for list views (like Programs, Roadmaps, Documentaries, Forums) which currently execute O(N log N) operations directly in the render body. Without memoization, these expensive calculations re-run on every render, even when non-related state changes occur.
**Action:** Always wrap derived filtering/sorting calculations in `useMemo` hooks with precise dependency arrays across list view pages to prevent unnecessary re-renders and CPU usage.
