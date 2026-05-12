## 2024-05-12 - Prevent HPP and Path Traversal in API Service
**Vulnerability:** Unencoded user input in API request URLs.
**Learning:** Constructing API endpoints using template literals without encoding user inputs can lead to HTTP Parameter Pollution and path traversal.
**Prevention:** Always wrap dynamic user input in `encodeURIComponent()` when constructing API request URLs.