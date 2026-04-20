## 2024-05-24 - Fix Missing URI Encoding in API Service
**Vulnerability:** Dynamic variables were interpolated directly into API endpoints without encoding, risking Path Traversal and HTTP Parameter Pollution (HPP).
**Learning:** Template literals do not automatically encode variables, which leaves endpoints vulnerable to malicious input containing characters like `?`, `&`, `/`, and `#`.
**Prevention:** Always wrap dynamic user input in `encodeURIComponent()` when constructing API endpoints.
