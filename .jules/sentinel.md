## 2025-04-25 - Fix missing URI encoding in API service
**Vulnerability:** User inputs (e.g., query, IDs) were injected directly into API URL template literals without sanitization, leading to HTTP Parameter Pollution and path traversal vulnerabilities.
**Learning:** Dynamic route segments and query parameters must be properly encoded before being appended to the API path.
**Prevention:** Always wrap variables representing path components or query strings in encodeURIComponent() when constructing API endpoints.
