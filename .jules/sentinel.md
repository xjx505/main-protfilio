## 2026-05-12 - [CRITICAL] Removed Hardcoded Gemini API Key in Backend Proxy
**Vulnerability:** A hardcoded Google Gemini API Key (`AIza...`) was present as a fallback in `api/genai.js` to prevent errors.
**Learning:** Under the Strict Visual Immutability Contract, removing fallbacks must be done carefully to ensure the application fails securely and gracefully. The application must return a structure-preserving response (e.g., `{ reply: "..." }`) rather than an unhandled 500 error that alters the frontend UI state.
**Prevention:** API keys must never be hardcoded as fallbacks. In a strict visual UI, ensure backend handlers fail securely by returning formatted data expected by the frontend when environment variables are missing.
