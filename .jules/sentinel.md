## 2025-07-04 - PII Leak in Error Handler
**Vulnerability:** The `handleFirestoreError` function in `components/ReviewSection.tsx` inadvertently exposes user PII (email, display name, photo URL) from `auth.currentUser` in client-side logs and errors.
**Learning:** Even well-intentioned error reporting can leak sensitive information if it blindly logs the entire user object.
**Prevention:** Only log necessary identifiers (like UID) and sanitize error objects before logging or throwing them on the client.
