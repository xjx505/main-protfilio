## 2024-10-24 - Serverless API Error Handling Context
**Vulnerability:** Hardcoded API key in serverless function (`api/genai.js`).
**Learning:** Removing the hardcoded key and throwing a missing environment variable error outside the `try...catch` block crashes the Vercel function, returning an unformatted 500 HTML page. This breaks expected JSON fallback schemas and violates visual immutability contracts.
**Prevention:** Always place credential validation and corresponding `throw new Error()` statements inside the existing `try...catch` block to ensure errors are caught and transformed into properly formatted JSON responses.
