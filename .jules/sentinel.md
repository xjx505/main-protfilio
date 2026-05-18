
## 2026-05-18 - [CRITICAL] Prevented PII leak in error logs
**Vulnerability:** The error handler \`handleFirestoreError\` logged full user \`authInfo\` (including email, providerData, uid) directly into console.error on Firestore request failures.
**Learning:** Defensive logging routines sometimes try to capture too much context, leading to unintentional exposure of PII into external log aggregators or browser consoles.
**Prevention:** Always filter or omit PII in explicit client-side logging routines, restricting logs to error messages, action types, and relevant non-sensitive paths.
