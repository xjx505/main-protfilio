## 2024-01-01 - [Init]\n**Vulnerability:** Initial\n**Learning:** Initial\n**Prevention:** Initial

## 2024-05-15 - [API Contact HTML Injection XSS Fix]
**Vulnerability:** HTML injection/XSS vulnerability in 'api/contact.js' because user inputs ('name' and 'message') were directly interpolated into the HTML email template string without sanitization.
**Learning:** When generating mixed-format emails (HTML + Plain text), HTML escaping must ONLY be applied to the 'html' payload, otherwise the plain text 'subject' or 'text' fallback will render escaped entities (like &\#039; for apostrophes).
**Prevention:** Use an escape function and selectively sanitize variables only where they are injected into an HTML context.
