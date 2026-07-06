## 2025-03-08 - [PII Leak in Client-Side Error Logging]
**Vulnerability:** The `handleFirestoreError` function in `components/ReviewSection.tsx` inadvertently exposes user PII (email, display name, photo URL) from `auth.currentUser` in client-side logs and errors.
**Learning:** Presentation-layer code that catches exceptions can easily leak sensitive auth state if it eagerly dumps the entire user object or context into `console.error` or thrown errors.
**Prevention:** Sanitize error objects in the UI layer before logging or throwing, explicitly selecting only safe fields (like error codes or non-sensitive messages).

## 2025-03-08 - [In-memory Rate Limiter Memory Leak]
**Vulnerability:** The `api/genai.js` Vercel serverless function implements rate limiting using an in-memory `Map` without an eviction policy.
**Learning:** In serverless environments, in-memory Maps are largely ineffective as state is not shared across instances, and without eviction, they introduce a memory leak/DoS vulnerability.
**Prevention:** Use a distributed store (e.g., Redis, Vercel KV) for serverless rate limiting.
