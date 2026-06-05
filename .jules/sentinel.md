## 2024-06-05 - 🛡️ Sentinel: [CRITICAL] Remove Hardcoded API Key Fallback in Serverless Handler
**Vulnerability:** A hardcoded Gemini API key fallback was present in the serverless handler api/genai.js.
**Learning:** Serverless functions in this codebase must handle missing secrets by throwing errors *inside* the existing try...catch block. Throwing outside crashes the function and returns unformatted HTML 500 errors, which breaks the UI fallback schemas and violates the Strict Visual Immutability Contract.
**Prevention:** Always enforce required environment variables within the try block that catches and formats responses to match expected JSON schemas.
