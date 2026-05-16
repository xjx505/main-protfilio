## 2025-03-08 - Found hardcoded Gemini API Key
**Vulnerability:** A hardcoded Gemini API Key is present in both `api/genai.js` and `services/gemini.ts`.
**Learning:** Hardcoded keys are a major security risk as they can be easily extracted from the frontend bundles or server files. The system should use an environment variable and rely on backend for handling the secret.
**Prevention:** Always use `process.env` or similar mechanisms for storing API keys.

## 2025-03-08 - Found hardcoded Firebase Configuration and Keys
**Vulnerability:** Firebase config including `apiKey` is hardcoded in `firebase.ts`. While standard for Firebase web SDK to expose some config, it could be better managed via environment variables. But given the immutability contract and visual impact risks, we need to be careful with Firebase config, especially since removing it without fallback might break connection.
**Learning:** Some configs are exposed in client by design (Firebase API key), but others should be hidden.
**Prevention:** Store sensitive secrets in env vars. For Firebase config, if we move to env vars, we must ensure it doesn't break the build or functionality.
