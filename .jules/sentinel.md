## 2026-03-10 - [Hardcoded API Key Removed]
**Vulnerability:** A hardcoded API key was present in `api/genai.js` (`process.env.API_KEY || 'AIzaSyAFaEgh5keyOrfcKvW3kwzsFkBSjydoOyo'`). If this repository is shared or becomes public, the hardcoded key is compromised.
**Learning:** Development defaults sometimes make it into production code as fallbacks, causing serious credential leaks.
**Prevention:** Always rely strictly on environment variables for secrets, and fail fast/securely if they are missing.
