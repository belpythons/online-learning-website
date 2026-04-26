## 2026-04-26 - Prevent HTTP Parameter Pollution and Path Traversal in API Service
**Vulnerability:** Unencoded dynamic user input (`query`, `id`, `lessonId`, etc.) directly interpolated into API endpoint URLs via template literals.
**Learning:** Interpolating unencoded variables directly into endpoint URLs can lead to HTTP Parameter Pollution (HPP) or path traversal if the user input contains URL-control characters like `&`, `?`, `/`, or `..`.
**Prevention:** Always wrap dynamic user inputs in API path construction with `encodeURIComponent()` to ensure characters are safely encoded and interpreted only as parameter values.
