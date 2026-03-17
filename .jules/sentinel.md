## 2024-05-19 - Escape user input in email body
**Vulnerability:** XSS vulnerability in `api/contact.js` where user input `name` and `message` are directly interpolated into the HTML email template.
**Learning:** Even internal tools/email bodies must sanitize user input to prevent HTML injection/XSS which could affect the email recipient's client.
**Prevention:** Always use a sanitization or escaping function on user input before rendering it in an HTML string.
