## 2024-05-31 - [CRITICAL] Remove Hardcoded Secrets in API Handlers
**Vulnerability:** A hardcoded API key (AIzaSy...) was found in `api/genai.js`, which could expose the secret if the source code is ever leaked.
**Learning:** Even backend proxy routes can leak secrets if they rely on hardcoded fallbacks instead of strictly enforcing environment variables in production.
**Prevention:** Strictly enforce environment variables in production configurations.
