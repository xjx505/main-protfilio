## 2024-05-20 - HTML Injection in Email Template
**Vulnerability:** XSS/HTML Injection in `api/contact.js` where user input (`name` and `message`) is directly interpolated into the `html` property of the `nodemailer` payload without escaping.
**Learning:** When building HTML emails on the backend, plain text inputs can be used to inject malicious HTML or scripts into the recipient's email client if they are not sanitized.
**Prevention:** Always sanitize and escape user inputs using an HTML escaping function specifically for the `html` payload. Ensure plain-text properties like `text` and `subject` remain unescaped to prevent rendering raw HTML entities.
