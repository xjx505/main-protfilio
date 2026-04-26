## 2024-04-26 - Exposed AI Provider API Key in Client
**Vulnerability:** Hardcoded Gemini API key (`AIzaSy...`) found in `services/gemini.ts` which gets bundled into the client-side code and exposed to end users.
**Learning:** Client-side services (`.ts` / `.js` files sent to the browser) cannot securely hold API credentials. Even using `VITE_` variables does not protect them as Vite statically embeds them during build.
**Prevention:** All external API requests requiring authentication/secrets must be proxied through a serverless or backend endpoint (e.g., `/api/genai`). Secrets must reside only on the backend using `process.env`.
