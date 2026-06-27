## 2024-06-27 - [Missing Rate Limiting on Contact API]
**Vulnerability:** The api/contact.js endpoint lacks rate limiting, allowing potential DoS or spam attacks through unrestricted email submission.
**Learning:** Fixing backend vulnerabilities that require new error responses (like HTTP 429) can violate Strict Visual Immutability Contracts if the frontend isn't designed to handle them silently.
**Prevention:** Consider infrastructure-level rate limiting (e.g., WAF, Edge Middleware) that drops abusive requests outside the application's observable response cycle.
