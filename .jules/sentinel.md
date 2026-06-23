## 2025-02-28 - Removed Hardcoded API Key in GenAI Backend
**Vulnerability:** A Google GenAI API key was hardcoded in `api/genai.js` as a fallback. This is a critical vulnerability that could lead to unauthorized API usage and billing abuse.
**Learning:** Even server-side files shouldn't contain hardcoded secrets as fallbacks, as they get committed to version control and exposed to anyone with repo access.
**Prevention:** Rely strictly on environment variables for sensitive credentials in server-side contexts. Ensure local development has `.env` correctly configured rather than using fallback keys in the code.
