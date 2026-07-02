## 2025-07-02 - Serverless In-Memory Rate Limiting Memory Leak
**Vulnerability:** In-memory Map used for rate limiting in serverless functions (e.g., Vercel api/*.js) causes memory leaks and DoS risks due to lack of shared state and eviction policy. Missing rate limiting on contact endpoints also presents a DoS risk.
**Learning:** Backend fixes that introduce new HTTP status codes (e.g., 429) violate the Strict Visual Immutability Contract because they alter client-side rendering or behavior.
**Prevention:** Use persistent datastores (e.g., Redis, Firestore) for serverless rate limiting, and ensure architectural decisions respect client-side immutability constraints.
