## 2024-05-21 - Hardcoded Fallback Secret in Serverless Endpoint
**Vulnerability:** A hardcoded Google Gemini API key was used as a fallback in the `api/genai.js` serverless function.
**Learning:** Hardcoded fallbacks are sometimes added during development to prevent local crashes, but they leak secrets to version control and negate environment variable controls. To maintain visual immutability/fallback schemas securely, error enforcement must happen inside the `try...catch` block.
**Prevention:** Enforce environment variable checks inside the handler's execution block and throw local errors that trigger secure, formatted fallback JSON responses instead of relying on hardcoded keys.
