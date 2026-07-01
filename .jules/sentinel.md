## 2026-07-01 - Prevent PII Leakage in Error Handlers
**Vulnerability:** Found PII leakage in components/ReviewSection.tsx where full authentication context (auth.currentUser including email, uid, and providerData) was being logged to the browser console in handleFirestoreError.
**Learning:** Client-side exception handlers in presentation layer components can inadvertently expose sensitive user data to the browser console or remote monitoring tools if the full auth object is included in the error payload.
**Prevention:** Strictly avoid including full authentication context objects in error payloads or console logs. Extract only non-sensitive identifiers if absolutely necessary for debugging, or rely on secure server-side logging.
