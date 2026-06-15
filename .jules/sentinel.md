## 2024-06-15 - Unformatted 500 Errors in Serverless Handlers
**Vulnerability:** Hardcoded API key in serverless API handler (`api/genai.js`).
**Learning:** When enforcing missing environment variables in serverless handlers, throwing an error outside the `try...catch` block causes the function to crash and Vercel to return an unformatted 500 HTML error page. This breaks expected JSON fallback schemas on the client side, violating the Visual Immutability Contract.
**Prevention:** Always place validation checks (`throw new Error(...)`) inside the existing `try...catch` block in serverless API routes to ensure errors are caught and properly formatted as JSON responses, preventing unhandled crashes.
