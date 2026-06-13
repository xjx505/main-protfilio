## 2024-06-13 - API Handler Error Fallback Constraints
**Vulnerability:** Hardcoded Gemini API key in serverless handler (`api/genai.js`).
**Learning:** When enforcing missing environment variables in serverless API handlers, throwing errors outside the existing `try...catch` block crashes the serverless function and returns an unformatted 500 HTML error page. This breaks expected JSON fallback schemas, violating visual immutability contracts.
**Prevention:** Always place missing environment variable assertions inside the existing `try...catch` block so the endpoint can fail gracefully and return the predefined JSON error response.
