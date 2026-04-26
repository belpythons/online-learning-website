## 2024-05-18 - [React Array Creation and useMemo]
**Learning:** In list view components (like Documentaries, Forum, Roadmap), filtering arrays derived from locally-defined static arrays recreates objects on every render, causing React's referential equality checks to fail inside `useMemo` hooks.
**Action:** Move static array definitions outside the React component body or separately memoize them before adding `useMemo` to the derived/filtered list.

## 2024-05-18 - [Destructuring Variable Renaming Regression Risk]
**Learning:** Naively prefixing destructured variables (e.g., from `useApi`) with underscores to bypass `no-unused-vars` rules is highly dangerous, as it often introduces ReferenceErrors if those variables are still referenced in the JSX (e.g., passing `loading` or `error` props to generic UI components).
**Action:** When resolving `no-unused-vars` errors by prefixing variables with underscores, always verify the variables are truly unused by thoroughly checking the entire file (particularly the JSX return statement) to avoid breaking existing functionality.
