## 2024-05-24 - [Title]
**Vulnerability:** [What you found]
**Learning:** [Why it existed]
**Prevention:** [How to avoid next time]
## 2024-05-24 - Removed Exposed API Key and Re-routed LLM Calls
**Vulnerability:** A hardcoded Google GenAI API key was exposed in client-side code (`services/gemini.ts`) and used as a fallback in server code (`api/genai.js`).
**Learning:** The client was making direct API calls, bypassing the server's protection and rate limiting completely.
**Prevention:** Ensure API keys are strictly read from server environment variables and client communication is always proxied through a secure backend endpoint.
