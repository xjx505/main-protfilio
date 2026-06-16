## 2024-05-06 - Initial setup
**Vulnerability:** None
**Learning:** Initialized sentinel security journal.
**Prevention:** N/A

## 2024-05-06 - Hardcoded Secrets & Type-Bypass XSS
**Vulnerability:** Found hardcoded fallback API Key in api/genai.js and XSS vulnerability via unsanitized user inputs in api/contact.js.
**Learning:** Hardcoded secrets in backend handlers violate security best practices and type-bypass vulnerabilities can occur if sanitization functions don't explicitly cast inputs to strings before applying regex.
**Prevention:** Never use hardcoded secrets as fallbacks, even for development/testing, and strictly typecast inputs to string before doing regex replacements for sanitization.
