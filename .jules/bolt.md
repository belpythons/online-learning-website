## 2024-04-14 - Unintended state mutation via sorting

**Learning:** `Math.random() - 0.5` inside a `sort` block for the `popular` default filter case caused an unpredictable re-rendering of the entire list whenever ANY component state change happened, even ones that had no effect on the list's order.
**Action:** Always wrap expensive, or unpredictable (like `Math.random`) array prototype methods in `useMemo` hooks so they only re-run when actual filter dependencies (`searchTerm`, `sortBy`) change.
