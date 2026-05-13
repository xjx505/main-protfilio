## 2025-05-13 - Securely Throwing Missing Key Errors
**Vulnerability:** A hardcoded Gemini API key existed in the frontend `services/gemini.ts` file.
**Learning:** When removing hardcoded API keys and moving the check into a backend proxy, throwing an error for a missing key outside the `try...catch` block can crash serverless functions and cause unhandled 500 error HTML to break visual structures. It must be inside the try block to ensure graceful JSON fallback schemas are preserved.
**Prevention:** Always place credential validation and explicit `throw new Error` inside existing error boundaries (`try...catch`) when refactoring serverless handlers under strict visual immutability contracts.
