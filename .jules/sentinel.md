## 2024-05-24 - Path Traversal & HPP via Unencoded API Path Parameters
**Vulnerability:** Dynamic user input in API endpoints within `src/services/apiService.js` was interpolated directly into template literals without encoding.
**Learning:** Failing to encode path parameters allows attackers to manipulate endpoint URLs, leading to path traversal or HTTP Parameter Pollution.
**Prevention:** Always use `encodeURIComponent()` when constructing API endpoints with dynamic user inputs.
