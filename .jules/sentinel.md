## 2024-04-23 - Prevent Path Traversal and HPP in API Service
**Vulnerability:** Unsanitized user inputs in API endpoint template literals.
**Learning:** Dynamic route parameters and query strings passed to Axios without encoding can allow attackers to inject path traversal sequences (`../`) or extra HTTP parameters, bypassing backend logic.
**Prevention:** Always wrap dynamic user inputs in API route construction with `encodeURIComponent()`.
