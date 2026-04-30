## 2024-05-24 - Unencoded URL Parameters in API Service
**Vulnerability:** Dynamic variables were interpolated directly into URL paths and query parameters in `apiService.js` without encoding.
**Learning:** This pattern exposes the application to HTTP Parameter Pollution (HPP) and path traversal vulnerabilities if malicious inputs contain special characters like `&`, `?`, `../`, etc.
**Prevention:** Always wrap dynamic user input in `encodeURIComponent()` when constructing API endpoints using template literals.
