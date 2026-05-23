## 2024-05-23 - Remove Hardcoded Secrets & Fix HTML Injection
**Vulnerability:** Hardcoded API key in `api/genai.js` and missing input sanitization in `api/contact.js` allowing HTML injection.
**Learning:** Hardcoded keys expose secrets. Not explicitly coercing inputs to string before replacing allows type-bypass vulnerabilities via arrays/objects.
**Prevention:** Ensure secrets are loaded securely from environment variables. Always explicitly coerce inputs to strings (e.g., `String(str)`) before applying sanitization regex.
