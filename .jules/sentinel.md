## 2024-06-09 - Discovery of PII Leakage in Error Payloads
**Vulnerability:** Full Firebase `auth.currentUser` objects (including PII) are serialized inside client error messages in `components/ReviewSection.tsx`.
**Learning:** Hard constraints like the Strict Visual Immutability Contract prevent direct patching of UI components, even for valid security fixes, requiring fallback to audit reporting.
**Prevention:** In future components, always explicitly map auth data to minimal metadata objects (e.g. `isAuthenticated`) before passing to error handlers.
