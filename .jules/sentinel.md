## 2026-04-27 - Proxying Secrets
**Vulnerability:** Hardcoded API keys in client-side bundles
**Learning:** Client-side secrets must be proxied through the backend `/api/genai` rather than using `VITE_` variables to prevent exposure in the JS bundle.
**Prevention:** Proxy client requests to serverless functions that hold the actual keys securely in env vars.
