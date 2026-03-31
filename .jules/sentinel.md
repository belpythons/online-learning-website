## 2024-05-18 - [Fix Insecure Deserialization in LocalStorage utils]
**Vulnerability:** Unhandled JSON.parse in localStorage utilities
**Learning:** The application was vulnerable to client-side DoS if localStorage data was tampered with, corrupted, or maliciously injected with invalid JSON.
**Prevention:** Always wrap JSON deserialization logic (`JSON.parse()`) within a `try-catch` block and return a safe default instead of throwing an error to the user or breaking the flow.