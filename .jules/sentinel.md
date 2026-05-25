## 2025-05-25 - Strict Visual Immutability with Missing Serverless Secrets
**Vulnerability:** Hardcoded API key in serverless endpoint `api/genai.js` to prevent 500 error page crashes when env variables are missing.
**Learning:** Throwing an error for missing secrets outside the `try...catch` block in serverless functions causes the provider to return an unformatted 500 HTML response, breaking JSON-expecting clients and violating the Strict Visual Immutability Contract. The hardcoded key was added as a risky workaround.
**Prevention:** Always enforce missing environment variables *inside* the existing `try...catch` block of the serverless handler, ensuring the application fails securely and returns a masked, visually immutable JSON fallback response.
