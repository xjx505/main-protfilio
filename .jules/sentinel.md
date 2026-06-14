## 2024-06-14 - Prevent PII leakage in Firestore error handling
**Vulnerability:** The error handler for `setDoc` exceptions in `components/ReviewSection.tsx` previously serialized and logged the entire Firebase `auth.currentUser` object. This leaked sensitive PII, including email address, provider details, and authentication tokens, into the client-side console and potentially remote monitoring tools.
**Learning:** PII leakage often occurs implicitly when complex auth state objects are inadvertently captured by error loggers.
**Prevention:** Explicitly sanitize error payloads in presentation layer components to avoid accidentally surfacing authentication context.
