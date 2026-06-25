## 2024-06-25 - PII Leakage in Client-Side Error Handlers
**Vulnerability:** The handleFirestoreError function in components/ReviewSection.tsx logs the full auth.currentUser object, exposing PII (email, uid, providerData) to the browser console.
**Learning:** Client-side exception handlers often unintentionally capture full authentication contexts for debugging, which leaks sensitive data to the presentation layer. Fixing this in Sentinel mode was aborted due to the Strict Visual Immutability Contract protecting presentation components.
**Prevention:** Explicitly pick non-sensitive fields (like error codes or operation types) for client-side logging instead of stringifying the entire context or user object.
