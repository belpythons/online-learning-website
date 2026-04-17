## 2024-04-17 - HTTP Parameter Pollution and Path Traversal in API Endpoint Construction
**Vulnerability:** Dynamic variables (e.g., `id`, `roadmapId`, `topicId`, `lessonId`, and `query`) were concatenated directly into URL paths and query parameters in `src/services/apiService.js` without any sanitization or encoding.
**Learning:** Directly embedding variables in strings can allow users to inject malicious characters (like `../` for path traversal or `&`/`=` for HTTP parameter pollution), thereby manipulating API requests in unintended ways.
**Prevention:** Always use `encodeURIComponent()` to properly encode user input when constructing URL paths and query strings using template literals.
