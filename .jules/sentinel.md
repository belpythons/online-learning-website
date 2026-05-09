## 2024-05-09 - Missing URL Encoding in API Service
**Vulnerability:** Dynamic inputs in API endpoint template literals were not URL-encoded (e.g., `/search?q=${query}`).
**Learning:** Failing to encode variables embedded in URLs can lead to HTTP Parameter Pollution (HPP) and path traversal if inputs contain special characters like `?`, `&`, or `/`.
**Prevention:** Always wrap dynamic user inputs inside API endpoints with `encodeURIComponent()`.
