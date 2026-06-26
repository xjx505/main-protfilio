## 2025-02-24 - PII Leakage in Presentation Layer
**Vulnerability:** The client-side error handling in components/ReviewSection.tsx logs the full auth.currentUser object to the console, exposing PII such as user email and provider data.
**Learning:** Including comprehensive auth context in error payloads for debugging inadvertently leaks sensitive data to the browser console, violating privacy expectations.
**Prevention:** Sanitize error payloads on the client-side to exclude PII like email or uid. Log only safe, generic error codes or use a secure backend logging service for detailed context.
