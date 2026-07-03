## 2026-07-03 - PII Leakage in Error Handling
**Vulnerability:** The `handleFirestoreError` function in `components/ReviewSection.tsx` logs user Personally Identifiable Information (PII) such as email, display name, and photo URL to the console and throws it in an error message during Firestore failures.
**Learning:** Error handlers intended for debugging can inadvertently expose sensitive user data on the client side if not carefully sanitized before logging or throwing.
**Prevention:** Avoid passing raw `currentUser` objects or specific PII to error handlers. Only log non-sensitive, actionable error codes and messages.
