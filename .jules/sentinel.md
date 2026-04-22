## 2023-10-27 - [Remove hardcoded Gemini API Key]
**Vulnerability:** Hardcoded Gemini API Key found in multiple files (`services/gemini.ts` and `api/genai.js`), making it possible to leak if the code is public or pushed. Also in `firebase.ts` and `firebase-applet-config.json` there is another api key for firebase.
**Learning:** Hardcoding credentials in source code exposes them to anyone who has access to the codebase. It should be securely loaded from environment variables and not checked into source control.
**Prevention:** Rely entirely on environment variables (e.g., `process.env.API_KEY`) and avoid providing plaintext fallbacks in source code.
