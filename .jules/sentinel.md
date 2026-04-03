## 2026-04-03 - Error Leakage in Production Console
**Vulnerability:** API error logging leaked sensitive backend details and stack traces directly to the user's browser console in production.
**Learning:** Default API interceptors were configured to dump raw error data indiscriminately, without checking the environment.
**Prevention:** Implement conditional logging using Vite's built-in `import.meta.env.DEV` flag to ensure detailed errors are only visible during local development, while generic safe messages are shown in production.
