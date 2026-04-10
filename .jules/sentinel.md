## 2024-04-10 - Unsanitized User Inputs in API URL Construction
**Vulnerability:** HTTP Parameter Pollution and Potential Path Traversal in API calls due to lack of `encodeURIComponent` wrapper around variable interpolation in `src/services/apiService.js`.
**Learning:** Variables such as IDs, query parameters, and roadmap/topic/lesson keys were directly appended to URLs using template literals without sanitization. This allowed input with unexpected characters (like `/` or `&`) to potentially traverse API paths or pollute downstream HTTP request parameters.
**Prevention:** In JavaScript frontend API services, invariably wrap user-controlled or dynamically structured path segments and query strings in `encodeURIComponent()`.
