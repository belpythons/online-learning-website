## 2024-04-13 - Costly derived state recalculation in lists
**Learning:** During render, filtering and sorting logic inside React components execute unconditionally. Array methods combined with repeated string methods (`.toLowerCase()`) executed for every item on every re-render (even unrelated state changes) can cause visible bottlenecks.
**Action:** Use `useMemo` for derived states like sorted/filtered lists that process more than a trivial amount of data. Further optimization can involve hoisting operations like `searchTerm.toLowerCase()` out of the `.filter()` callback.
