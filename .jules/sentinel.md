## 2025-02-23 - HTML Injection in Contact API
**Vulnerability:** The `/api/contact.js` endpoint interpolates user-provided `name` and `message` directly into an HTML email template without sanitization, leading to HTML Injection/XSS in the recipient's email client.
**Learning:** Even server-side processes like email generation are vulnerable to XSS if they construct HTML payloads using raw input. Relying on the browser for input structure is insufficient.
**Prevention:** Implement a strict HTML entity sanitization function that also explicitly coerces inputs to strings before applying regex to prevent type-bypass attacks.
