## 2025-04-13 - Prevent Sensitive Auth Data Exposure in Error Handling
**Vulnerability:** The application logs and throws complete Firebase auth user details (including email, provider details) upon a Firestore error in the `ReviewSection` component.
**Learning:** Overly permissive error logging can inadvertently expose PII (Personally Identifiable Information) in console output or reporting integrations.
**Prevention:** Only log necessary diagnostic information like User ID or tenant ID; never log emails, credentials, or full provider info.
