## 2025-03-08 - Serverless Function HTML 500 Leakage
**Vulnerability:** Hardcoded API key in serverless API endpoint (`api/genai.js`), and risking an unhandled 500 HTML error page if environment variable validation occurs outside the try-catch block.
**Learning:** Validating missing environment variables outside the try-catch block in serverless API handlers causes the function to crash, returning an unformatted 500 HTML error page instead of expected JSON. This violates the Strict Visual Immutability Contract by breaking UI fallbacks.
**Prevention:** Always place missing environment variable enforcement `throw new Error(...)` statements inside the existing `try...catch` block to ensure masked, user-friendly JSON fallbacks are returned.
