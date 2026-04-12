## 2025-04-12 - Prevent HTTP Parameter Pollution and Path Traversal in API calls
**Vulnerability:** Unencoded user inputs embedded in template literals for API paths (e.g., `/search?q=${query}` and `/lessons/${id}`) introduced HTTP Parameter Pollution (HPP) and path traversal risks.
**Learning:** In Vite/React frontend architectures, dynamically constructing endpoints without properly escaping input can allow malicious query structures or URI manipulation before passing to the backend.
**Prevention:** Always wrap dynamic URL segments and query parameters in `encodeURIComponent()` to sanitize them when constructing API paths.
