## 2025-07-05 - Rejected Security Changes Due to UI Contract
**Vulnerability:** PII (email, provider data) leakage in `handleFirestoreError` inside `components/ReviewSection.tsx`.
**Learning:** Security fixes in presentation-layer files (`components/*.tsx`) must be aborted if they risk altering client-side behavior or rendering under the Strict Visual Immutability Contract. The same applies to API endpoint rate-limiting (`api/contact.js`) which might return new status codes (e.g., 429).
**Prevention:** Future audits should prioritize identifying vulnerabilities, but fixes must be strictly isolated to pure backend or infrastructure changes that guarantee zero user-facing impact.
