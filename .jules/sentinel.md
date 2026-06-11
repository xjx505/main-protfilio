## 2024-06-11 - [PII Leakage in Error Handler]
**Vulnerability:** The error handler in `components/ReviewSection.tsx` logged the full `auth.currentUser` object, including sensitive PII like email and provider data, to the browser console and threw it as an error message.
**Learning:** Client-side error handling often unintentionally exposes sensitive information when trying to provide detailed debugging context.
**Prevention:** Avoid logging complete authentication context objects or detailed internal state to the console or including them in error messages. Log only generic errors or non-sensitive metadata (like `operationType`) and provide safe, generic messages to the user.
