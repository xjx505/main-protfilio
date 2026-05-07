## 2025-05-07 - Sensitive PII Exposure in Error Handling
**Vulnerability:** The `ReviewSection.tsx` component logged and threw an error containing an `authInfo` object populated with PII (userId, email, providerData like displayName and photoUrl).
**Learning:** Error boundaries and Firestore error handlers can unintentionally expose authentication state and PII to the browser console and potential error reporting tools.
**Prevention:** Ensure error payloads strictly log the error string, operation type, and path without attaching sensitive nested objects like `authInfo`.
