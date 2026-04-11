## 2026-04-11 - [Path Traversal and HPP in API Service Template Literals]
**Vulnerability:** [Dynamic user input such as `id` and `query` variables were directly injected into URL path strings without encoding in `src/services/apiService.js`, leading to potential HTTP Parameter Pollution (HPP) and Path Traversal.]
**Learning:** [Constructing API endpoints using template literals directly exposes the application to injection attacks if the dynamic variables contain characters like `../` or `?param=value`. Downstream services or local APIs might interpret these poorly constructed endpoints in an unintended manner.]
**Prevention:** [Always wrap dynamic user input with `encodeURIComponent()` when embedding them into URL path segments within template literals in API service files.]
