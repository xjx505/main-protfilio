## 2025-02-20 - HTML Injection Type-Bypass in Sanitization
**Vulnerability:** The `api/contact.js` endpoint lacked input sanitization, opening it to HTML injection when rendering emails.
**Learning:** Even when adding simple string replacement (e.g., `.replace`) for escaping HTML characters, attackers can bypass string type checks by sending unexpected input types (like arrays or objects) in JSON payloads.
**Prevention:** Always explicitly coerce inputs to strings (`String(str)`) before applying sanitization routines (like Regex replacements) to prevent type-bypass attacks.
