## 2024-05-05 - Remove PII leakage in error handling
**Vulnerability:** User PII (email, uid, providerData) was included in the `authInfo` object and logged to the console/thrown in errors via `handleFirestoreError` in `components/ReviewSection.tsx`.
**Learning:** Including user objects directly in error handlers without filtering out sensitive info like emails or uids can lead to accidental PII leakage in browser logs or error tracking systems.
**Prevention:** Explicitly exclude sensitive properties (`email`, `uid`, `providerData`) when constructing error payloads and only include non-PII diagnostic information.
