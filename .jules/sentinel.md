## 2026-05-19 - [CRITICAL] Fix Sensitive Data Exposure in Error Logs
**Vulnerability:** `components/ReviewSection.tsx` constructed an `errInfo` object during Firestore errors that included sensitive `authInfo` (PII like `email`, `uid`, and `providerData`), which was then stringified and logged to the console and exposed in browser error instances.
**Learning:** When generating debug context for cloud DB errors on the client, injecting full authentication objects indiscriminately leads to PII leakage in the browser console.
**Prevention:** Strictly pick out non-sensitive fields or avoid logging full auth user objects in UI layer catch blocks.
