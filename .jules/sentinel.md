## 2024-05-03 - [Fix Path Traversal in API Service]
**Vulnerability:** [Path traversal and HPP via unsanitized template literals]
**Learning:** [Dynamic segments in API paths need encodeURIComponent to safely handle special chars and prevent path injections]
**Prevention:** [Always wrap dynamic path/query params in encodeURIComponent()]