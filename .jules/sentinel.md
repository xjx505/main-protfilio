## 2024-05-15 - Hardcoded API Key Leak
**Vulnerability:** Hardcoded API key found in multiple files (`services/gemini.ts` and `api/genai.js`).
**Learning:** Hardcoding API keys exposes them to potential leakage and unauthorized access.
**Prevention:** Use environment variables for sensitive configuration data like API keys.
