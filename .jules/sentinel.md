## 2024-05-24 - HTML Injection in Contact Endpoint
**Vulnerability:** The api/contact.js endpoint interpolated user inputs (name and message) directly into the HTML email template, creating an XSS/HTML injection vulnerability.
**Learning:** Node.js endpoints handling JSON payloads can be bypassed by type manipulation (e.g. passing objects/arrays instead of strings) if the input type isn't explicitly coerced to a string before escaping/regex replacements.
**Prevention:** Implement a sanitizeHTML helper that explicitly coerces inputs using String(str) before escaping HTML entities.
