## 2024-06-08 - 🛡️ Sentinel: [CRITICAL] Remove hardcoded API key from genai.js
**Vulnerability:** The serverless function had a hardcoded API key as a fallback.
**Learning:** When enforcing the environment variable check, we must throw the error inside the try...catch block. Throwing it outside causes the serverless function to crash with an unformatted 500 HTML error page, violating the expected JSON schema and breaking visual immutability on the frontend.
**Prevention:** Always validate required environment variables inside the main execution block where errors are caught and masked into predictable JSON schemas.
