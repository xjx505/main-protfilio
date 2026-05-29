## 2025-05-30 - [Fix] Remove PII leak in error logging
**Vulnerability:** Firebase auth context containing sensitive user information (PII) was leaked to the browser's console and thrown via Error objects in `components/ReviewSection.tsx`.
**Learning:** The application inadvertently included `auth.currentUser` data in `handleFirestoreError`, risking exposure of sensitive user details on failure.
**Prevention:** Never include full authentication contexts or PII in client-side error payloads; handle user contexts strictly on the server or ensure they are sanitized when building error structures.
