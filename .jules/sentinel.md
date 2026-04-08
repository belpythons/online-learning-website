## 2024-04-08 - Prevent HTTP Parameter Pollution in API Service
**Vulnerability:** Unsanitized user input directly interpolated into API query parameters.
**Learning:** `searchApi.search` accepted unescaped query strings, which could allow attackers to inject additional parameters or break the URL structure (HPP).
**Prevention:** Always use `encodeURIComponent` when passing user input into URL query parameters or use Axios's built-in `params` object for automatic serialization.
