## 2024-05-01 - Prevent HTTP Parameter Pollution and Path Traversal in API Endpoints
**Vulnerability:** API endpoints using raw template literals for user inputs (e.g., `/search?q=${query}`) are susceptible to HTTP Parameter Pollution and Path Traversal.
**Learning:** The codebase systematically uses unencoded string interpolation for constructing API paths and query parameters in `src/services/apiService.js`, which allows malicious input to alter the intended API request structure.
**Prevention:** Always wrap dynamic user input in `encodeURIComponent()` when constructing URLs or paths using template literals in API services.
