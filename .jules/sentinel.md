## 2024-06-03 - [Remove hardcoded API key from genai.js]
**Vulnerability:** Hardcoded Gemini API key in serverless API endpoint (`api/genai.js`).
**Learning:** When enforcing missing environment variables in serverless API handlers under a Strict Visual Immutability Contract, the `throw new Error(...)` statement must be placed inside the existing `try...catch` block. Throwing it outside causes the serverless function to crash with an unformatted 500 HTML error page, breaking expected JSON fallback schemas.
**Prevention:** Always validate environment variables within the request handler's main `try...catch` block to ensure secure, graceful error masking that preserves client-side visual immutability.
