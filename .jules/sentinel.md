## 2024-04-14 - Prevent HTTP Parameter Pollution and Path Traversal in API calls
**Vulnerability:** Unsanitized dynamic inputs in API endpoints (e.g., template literals like `/api/roadmaps/${id}`) allow for HTTP Parameter Pollution and Path Traversal.
**Learning:** Downstream components depend on these inputs, which if unescaped, could manipulate the request path or query parameters unexpectedly.
**Prevention:** Always wrap dynamic user input injected into URL paths or query parameters with `encodeURIComponent()` to ensure safe transmission.