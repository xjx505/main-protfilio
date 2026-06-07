## 2024-06-07 - Secure Failure Pattern for Missing Secrets
**Vulnerability:** Hardcoded API key found in serverless handler (`api/genai.js`) as a fallback for missing environment variables.
**Learning:** Throwing an error for missing secrets outside the `try...catch` block crashes the serverless function, returning a 500 HTML page which breaks the visual immutability contract by failing the expected JSON schema.
**Prevention:** Always place the check and `throw new Error(...)` inside the existing `try...catch` block so the endpoint can fail securely by returning a masked, schema-compliant JSON response (e.g., `{ reply: "..." }`).
