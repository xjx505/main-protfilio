## 2024-03-26 - Backend Email HTML Injection Prevention
**Vulnerability:** The `/api/contact` endpoint directly interpolated unsanitized user inputs (`name` and `message`) into an HTML email template. This allowed for HTML injection/XSS in the recipient's email client.
**Learning:** Email clients parsing HTML can be susceptible to injection if inputs aren't escaped. However, applying HTML escaping to plain-text fields (like `subject` or `text`) degrades the experience by rendering raw HTML entities.
**Prevention:** Always sanitize user inputs explicitly for the `html` payload while keeping plain-text equivalents (e.g., `subject`, `text`) unescaped to ensure proper display across different context types.
