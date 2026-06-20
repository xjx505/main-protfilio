## 2026-06-20 - [Firestore Error Details Leak]
**Vulnerability:** The `handleFirestoreError` function in `ReviewSection.tsx` was capturing and throwing the full `auth.currentUser` object, which contains sensitive PII (email, uid, provider details), whenever a Firestore write failed.
**Learning:** Even if an error is meant to be handled internally or passed to a logging service, full authentication objects should never be included in the error payload, as this can easily lead to data exposure in client-side stack traces, browser consoles, or remote error monitoring tools.
**Prevention:** Explicitly construct error payloads to include only the necessary context (like `operationType` and `path`) and sanitize or exclude any raw user authentication context.
