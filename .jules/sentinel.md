## 2024-04-10 - [Sentinel] XSS via Nodemailer HTML Payload
**Vulnerability:** Found a server-side HTML injection / potential XSS vulnerability in `api/contact.js`. Unsanitized user inputs (`name` and `message`) were directly interpolated into the `html` payload of the `nodemailer.sendMail` configuration.
**Learning:** Even backend functions that do not render to the browser can introduce XSS risks if they format HTML content sent to third-party clients (like email clients). Any user input interpolated into HTML templates must be sanitized.
**Prevention:** Implement HTML entity encoding (e.g., escaping `&`, `<`, `>`, `"`, `'`) for all user-provided data before embedding it into HTML email payloads. Always treat user input as untrusted, regardless of the final rendering destination.
