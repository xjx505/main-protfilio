## 2024-04-24 - Removed hardcoded API keys
**Vulnerability:** Hardcoded API keys (Firebase and Gemini) were found in source code files (`firebase.ts`, `services/gemini.ts`, `api/genai.js`, and `firebase-applet-config.json`).
**Learning:** Hardcoding API keys exposes sensitive credentials to version control and client-side code, which can lead to unauthorized access.
**Prevention:** Use environment variables (e.g., `import.meta.env` for Vite and `process.env` for Node.js backends) to manage secrets securely, and ensure they are typed appropriately.
