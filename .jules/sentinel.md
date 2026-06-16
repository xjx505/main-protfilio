## 2024-05-24 - HTML Injection in Email Templates
**Vulnerability:** XSS/HTML Injection in contact endpoint
**Learning:** The contact endpoint directly injected user input (`name` and `message`) into an HTML email template. This allowed malicious users to send emails containing HTML or potentially executable scripts that could affect the recipient.
**Prevention:** Always escape user input when creating HTML templates to prevent arbitrary code execution or UI manipulation in the email client.
