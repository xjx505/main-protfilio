## 2024-03-12 - Hardcoded Secrets in Source Code
**Vulnerability:** System instructions and email logic contained hardcoded PII/emails. There is also a lack of input validation for GenAI prompts. The `services/gemini.ts` exposes API key logic that should be handled serverside. Wait, `services/gemini.ts` seems to be running in the browser? Let's check where it's imported.
**Learning:** Client-side services that call APIs directly expose API keys. They should proxy through the backend `api/genai.js` to hide secrets and apply rate limits.
**Prevention:** Always route AI model interactions through a backend service. Never hardcode sensitive emails.
