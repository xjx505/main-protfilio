## 2024-05-24 - Removed PII exposure from Firestore error logs
**Vulnerability:** Firebase `auth.currentUser` objects containing sensitive user data (PII like email, provider info) were being serialized and exposed in error logs when Firestore write operations failed.
**Learning:** Extracting only necessary, non-sensitive IDs for logs rather than blindly dumping context objects prevents inadvertent exposure of private user records to log monitoring tools or the browser console.
**Prevention:** Avoid attaching full auth/user objects into generic error handlers. Instead, explicitly extract and log only the user ID (`uid`) or use safe logging utilities.
