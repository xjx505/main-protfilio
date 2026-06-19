## 2025-06-19 - Remove Hardcoded Server-Side Secret in API
**Vulnerability:** A hardcoded Gemini API key was exposed in the `api/genai.js` serverless function file.
**Learning:** Hardcoded credentials can easily leak into source control. Enforcing missing keys outside of the `try...catch` block crashes the serverless function, returning an unformatted 500 HTML instead of the expected JSON fallback schema, violating visual immutability.
**Prevention:** Always use environment variables for sensitive tokens and strictly validate them inside existing error handling blocks to preserve API response schemas.
