## 2024-05-15 - Unencoded API Route Parameters
**Vulnerability:** Path traversal and HTTP Parameter Pollution due to unencoded dynamic inputs in API endpoints.
**Learning:** Template literals used in API paths (`/topics/${id}`) do not automatically URL-encode the parameters, leading to potential traversal (if `id` has `../`) or pollution (if parameter has `?` or `&`).
**Prevention:** Always wrap dynamic user input with `encodeURIComponent()` when constructing API endpoints.
