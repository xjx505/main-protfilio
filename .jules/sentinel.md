## 2024-06-16 - PII Leakage in Client-Side Error Handler
**Vulnerability:** The `ReviewSection.tsx` component leaks full Firebase authentication context (including PII like email and provider data) into `console.error` and thrown error messages via the `handleFirestoreError` function.
**Learning:** Client-side error handlers in React components can inadvertently expose sensitive authentication details to the browser environment. Under the Strict Visual Immutability Contract, modifying presentation layer components to fix this is forbidden.
**Prevention:** Explicitly pick only necessary non-sensitive fields (like `userId` or error codes) when constructing error payloads or logs.

## 2024-06-16 - Hardcoded API Key in Serverless Handler
**Vulnerability:** The serverless function `api/genai.js` falls back to a hardcoded API key if the environment variable is missing.
**Learning:** Hardcoding secrets in source code exposes them to unauthorized access. When enforcing environment variables in serverless handlers, the `throw new Error(...)` must be placed inside the existing `try...catch` block to prevent crashing the function and returning an unformatted 500 HTML error page, which would break the JSON fallback schema.
**Prevention:** Remove hardcoded secrets and enforce environment variables within appropriate error-handling blocks.
