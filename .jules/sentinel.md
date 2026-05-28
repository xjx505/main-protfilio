## 2025-05-28 - Removed Hardcoded API Key in API Route
**Vulnerability:** A hardcoded Google Gemini API key was used as a fallback in `api/genai.js` when the environment variable was missing.
**Learning:** Throwing validation errors for missing environment variables outside of `try...catch` blocks in serverless handlers causes unhandled crashes that return 500 HTML pages. This violates expected JSON schema responses and breaks the frontend UI.
**Prevention:** Place environment variable validation and error throwing inside the handler's `try...catch` block to securely handle missing secrets while preserving the correct application error UI state.
