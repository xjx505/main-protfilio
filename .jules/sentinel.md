## 2025-04-19 - [CRITICAL] Fix API Key Exposure and IP Spoofing
**Vulnerability:** Client-side API key exposure and IP spoofing.
**Learning:** Hardcoding API keys in frontend code exposes them to anyone who inspects the network traffic. Rate limiting using the `x-forwarded-for` header is vulnerable to IP spoofing.
**Prevention:** Always proxy requests through a backend server and use the `x-real-ip` header for rate limiting in Vercel environments.