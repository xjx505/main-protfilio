## 2024-06-04 - Remove Hardcoded API Key in API Route

**Vulnerability:** The Google GenAI API key was hardcoded as a fallback in the serverless API route `api/genai.js` (`process.env.API_KEY || 'AIzaSyA0...'`). While this is a server-side route, committing secrets to the repository is a critical security vulnerability.

**Learning:** It's important to never hardcode API keys, even in backend code, as it exposes the key if the repository source code is ever leaked or accessed.

**Prevention:** Ensure API keys are always accessed purely through environment variables (e.g., `process.env.API_KEY`) and never include fallback plaintext strings in the source code.
