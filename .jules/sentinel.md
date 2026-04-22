## 2026-04-22 - Prevent Path Traversal and HTTP Parameter Pollution
**Vulnerability:** Unencoded user input in API endpoint template literals (e.g., `/search?q=${query}` and `/roadmaps/${id}`).
**Learning:** Dynamic route parameters and query strings must always be URL-encoded to prevent injection of special characters like `&`, `=`, or `/` that can alter the intended API request structure.
**Prevention:** Always use `encodeURIComponent()` when interpolating dynamic variables into URL template literals.
