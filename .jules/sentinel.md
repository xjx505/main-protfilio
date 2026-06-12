## 2024-06-12 - PII Leakage in Client-Side Error Payloads
**Vulnerability:** Discovered that the error handling code in components/ReviewSection.tsx logs properties from the auth.currentUser object to the console, exposing sensitive PII like emails, UIDs, and provider details.
**Learning:** This highlights a pattern of over-sharing authentication context in client-side error handlers, likely to aid debugging. However, under the Strict Visual Immutability Contract, resolving this in the presentation layer is forbidden due to the risk of visual regressions.
**Prevention:** During code reviews, ensure error handlers strictly avoid logging full authentication contexts or any sensitive user data to the client console.
