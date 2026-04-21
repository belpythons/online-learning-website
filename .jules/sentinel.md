## 2024-04-21 - Fix HPP and Path Traversal in API Service
**Vulnerability:** Dynamic user input in template literals for API endpoints was unencoded, allowing HTTP Parameter Pollution and path traversal.
**Learning:** Template literals without encoding bypass parameter sanitization, creating dangerous URL paths when user input contains special characters like `&`, `#`, or `/`.
**Prevention:** Always wrap dynamic user input in API paths with `encodeURIComponent()`.
