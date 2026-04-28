## 2025-04-28 - Secure API Template Literals
**Vulnerability:** Unencoded user input embedded directly into API endpoint URLs via template literals in `src/services/apiService.js` (e.g., `/search?q=${query}`, `/lessons/${id}`).
**Learning:** Directly interpolating user-controlled variables into URL strings without encoding them allows for HTTP Parameter Pollution (HPP) or path traversal attacks. For example, a query like `?q=a&b=c` or an ID containing `../` can manipulate the intended request structure.
**Prevention:** Always sanitize dynamic parameters inserted into URL paths or query strings by wrapping them in `encodeURIComponent()` before concatenation or interpolation.
