
## 2026-05-10 - HTML Injection in Node Mailer Server
**Vulnerability:** Input payloads from the client were not sanitized before being directly injected into HTML emails.
**Learning:** Always explicitly coerce inputs into strings to protect from type-bypasses when sanitizing json payloads.
**Prevention:** Use an explicit HTML sanitizer for raw HTML injections even for internal or external email systems.
