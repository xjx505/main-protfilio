## 2025-05-15 - PII Exposure in Firestore Error Handler
**Vulnerability:** The `handleFirestoreError` function in `components/ReviewSection.tsx` included sensitive user data (PII) like `uid`, `email`, and `providerData` in the error object that is logged to the console and thrown to the ErrorBoundary.
**Learning:** Error boundaries and error logging mechanisms often unintentionally capture and expose sensitive data if the error object is overly verbose.
**Prevention:** Explicitly exclude sensitive information (like the `authInfo` object) from error payloads. Ensure error handlers only include necessary contextual information like `operationType`.
