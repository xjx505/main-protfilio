## 2024-06-17 - PII Leakage in Error Handler
**Vulnerability:** The handleFirestoreError function in components/ReviewSection.tsx logs the full auth.currentUser object (including PII like email, uid, and provider data) to the console when an error occurs, exposing sensitive user data.
**Learning:** Even internal error logging can introduce critical security risks if full authentication objects are serialized and exposed to the browser console. This is a common pattern when developers attempt to capture context for debugging without sanitizing the payload.
**Prevention:** Always sanitize error context payloads before logging or transmitting. Only include non-sensitive identifiers and explicitly exclude full user objects or PII arrays like providerData.
