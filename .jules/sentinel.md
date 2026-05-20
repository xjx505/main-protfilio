## 2025-05-20 - [Hardcoded API Key in Firebase Config]
**Vulnerability:** A hardcoded Firebase API key was found in `firebase.ts`.
**Learning:** Hardcoding API keys allows anyone to scrape and abuse them.
**Prevention:** Store keys in environment variables and use `import.meta.env` to access them securely.

## 2025-05-20 - [HTML Injection in Contact Endpoint]
**Vulnerability:** The contact API was rendering user input without sanitization into an HTML email, allowing HTML injection.
**Learning:** Even internal emails need sanitization to prevent malicious formatting or phishing links, and inputs must be explicitly coerced to strings before escaping to prevent type-bypass vulnerabilities.
**Prevention:** Implement a sanitizeHTML helper that coerces to string and escapes characters, and apply it to all user inputs rendered in HTML templates.
