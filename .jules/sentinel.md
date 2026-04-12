## 2024-04-12 - Exposing raw API key in client bundle
**Vulnerability:** Hardcoded Google Gemini API keys `AIzaSy...` are hardcoded in the `services/gemini.ts` and `firebase.ts` config files. When a user builds the React/Vite app, these keys get bundled directly into the public Javascript.
**Learning:** The frontend makes direct calls to Google APIs instead of proxying these requests through a backend.
**Prevention:** Remove API keys from frontend configuration and pass them as environment variables server-side (like inside an API proxy endpoint or Firebase Function), keeping them completely out of the client build.
