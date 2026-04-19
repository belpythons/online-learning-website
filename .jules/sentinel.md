## 2024-04-19 - Missing URL Encoding in API Service

**Vulnerability:** Path Traversal and HTTP Parameter Pollution (HPP) in dynamic API endpoint paths.

**Learning:** Unsanitized variables used within template literals for constructing API request paths (e.g., `api.get(\`/roadmaps/${id}\`)`) allow attackers to manipulate the intended route. For example, passing `../admin` as an ID could bypass expected routing logic, and unencoded query parameters could lead to HTTP Parameter Pollution if an attacker includes additional `&key=value` strings.

**Prevention:** Always wrap dynamic user input used in URL paths and queries with `encodeURIComponent()` to ensure that special characters (like `/`, `?`, `&`) are safely encoded as part of the data rather than interpreted as URL syntax.