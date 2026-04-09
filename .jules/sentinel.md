## 2024-04-09 - [Path Traversal and HPP Fix in API Service]
**Vulnerability:** Dynamic user input (like IDs and query strings) was directly interpolated into URL strings within `src/services/apiService.js` without any sanitization or encoding.
**Learning:** This pattern existed because standard JavaScript template literals were used for convenience, overlooking the risks of Path Traversal (e.g., passing `../` in an ID) and HTTP Parameter Pollution (HPP).
**Prevention:** Always wrap dynamic path segments and query parameters in `encodeURIComponent()` when constructing API requests manually.
