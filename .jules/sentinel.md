## 2026-03-23 - [Client-Side API Key Exposure]
**Vulnerability:** Client-side codebase (via vite.config.ts) was exposing sensitive API keys (GEMINI_API_KEY) in the build output to be used directly in services/gemini.ts.
**Learning:** Relying on 'define' injections for production secrets into client bundles is highly insecure, allowing any user to easily scrape the API key.
**Prevention:** Utilize backend proxies/serverless functions (e.g. /api/genai) to securely handle secrets and authenticate downstream API requests.
