## 2024-05-22 - Remove hardcoded API key with safe fallback
**Vulnerability:** Hardcoded API key in serverless endpoint (`api/genai.js`).
**Learning:** When enforcing missing environment variables in serverless API handlers under a Strict Visual Immutability Contract, throwing an error outside the `try...catch` block causes the function to crash and return an unformatted 500 HTML error page. This breaks expected JSON fallback schemas and violates the immutability contract.
**Prevention:** Always place the `throw new Error(...)` statement inside the existing `try...catch` block to ensure the serverless function fails securely by returning a masked user-friendly JSON response matching the expected success schema.
