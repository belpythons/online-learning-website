## 2025-05-08 - Prevent HTTP Parameter Pollution and Path Traversal in API Service
**Vulnerability:** Unsanitized dynamic inputs (`id`, `query`, etc.) passed directly into template literals in API endpoint paths.
**Learning:** This exposes the application to HTTP Parameter Pollution and potential Path Traversal vulnerabilities, where malicious actors could manipulate the API route logic by inserting special characters.
**Prevention:** Wrap all dynamic path variables injected into template literals using `encodeURIComponent()` to ensure URL boundaries and structure are preserved.