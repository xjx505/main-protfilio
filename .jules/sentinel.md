## 2024-05-30 - Serverless API Key Hardcoding & Error Handling
**Vulnerability:** A hardcoded API key (`AIzaSyA...`) was present as a fallback in `api/genai.js`.
**Learning:** While Vercel functions (`api/genai.js`) run on the backend, hardcoding secrets in them is still insecure. Additionally, throwing errors outside of the `try...catch` block in serverless functions can break the visual UI by returning an HTML 500 error instead of a schema-matching JSON response, violating strict visual immutability contracts.
**Prevention:** Remove hardcoded secrets from serverless routes, enforce the presence of environment variables exclusively within `try...catch` blocks, and ensure the `catch` handler always returns a structurally safe JSON fallback.
