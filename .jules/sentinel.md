## 2026-04-18 - Hardcoded Firebase and Gemini API keys
**Vulnerability:** Firebase and Gemini API keys are hardcoded in the codebase, including a client-side hardcoded Gemini key.
**Learning:** This exposes sensitive credentials which could lead to unauthorized API usage or data breaches.
**Prevention:** Always use environment variables for sensitive credentials.
