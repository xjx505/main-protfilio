## 2024-06-18 - [PII Leakage in Error Boundary]
**Vulnerability:** The `handleFirestoreError` function in `components/ReviewSection.tsx` logs specific PII properties extracted from `auth.currentUser` (like uid and email) to the console and includes them in the Error message payload, which is caught by `ErrorBoundary`.
**Learning:** PII leakage in presentation layer error handling cannot be safely refactored under the Strict Visual Immutability Contract without risking changes to the `ErrorBoundary` rendering behavior. Modifying error payloads directly impacts UI state when errors are serialized and displayed.
**Prevention:** Enforce strict error sanitization at the service layer before errors propagate to UI components, ensuring full `authInfo` objects are never passed to standard `Error` constructors.

## 2024-06-18 - [Hardcoded GenAI Key in Serverless Function]
**Vulnerability:** A fallback API key (`AIzaSyA0jQAJGCDQ4BvRg4rUY3A2Ct6iIyyHPns`) was hardcoded in `api/genai.js`.
**Learning:** Hardcoded secrets in serverless API routes pose a critical risk. When removing them and enforcing environment variables, throwing an error outside the `try...catch` block crashes the serverless function and returns an unformatted HTML 500 error page, violating the expected JSON fallback schema (`{ reply: "..." }`).
**Prevention:** Always place validation logic (like throwing on missing environment variables) inside the route's primary `try...catch` block to ensure errors are masked and proper fallback responses are generated.
