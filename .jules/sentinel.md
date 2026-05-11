## 2024-05-24 - Prevent Path Traversal and HPP in API Service
**Vulnerability:** Dynamic user inputs in API service template literals are not URL-encoded.
**Learning:** This can lead to HTTP Parameter Pollution (HPP) and path traversal vulnerabilities if user input contains special characters or path modifiers (like `../`).
**Prevention:** Always wrap dynamic user inputs in `encodeURIComponent()` when constructing API endpoints.