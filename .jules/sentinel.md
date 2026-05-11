## 2026-05-11 - [CRITICAL] Client-side Hardcoded Gemini API Key & Prompt Leakage
**Vulnerability:** A hardcoded API key ('AIzaSyA0jQAJGCDQ4BvRg4rUY3A2Ct6iIyyHPns') and the full SYSTEM_PROMPT were exposed in the client-side module `services/gemini.ts`. Additionally, a hardcoded fallback API key existed in the server-side `api/genai.js` endpoint.
**Learning:** Relying on client-side proxying without a secure server layer exposes critical API credentials to end-users, leading to unauthorized usage and prompt leakage.
**Prevention:** Migrate all API interaction and secret handling entirely to a secure backend route and never store API credentials in the frontend bundle.
