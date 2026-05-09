## $(date +%Y-%m-%d) - [CRITICAL] Fix Hardcoded Gemini API Key
**Vulnerability:** The Gemini API key and system prompt were hardcoded in the client-side services/gemini.ts file, exposing the secret and allowing bypass of backend logic.
**Learning:** Client-side services must securely proxy AI requests through a backend endpoint (/api/genai) instead of initializing the client with a hardcoded key.
**Prevention:** Always use environment variables on the backend and route client requests through an API layer. Never hardcode secrets in front-end code.
