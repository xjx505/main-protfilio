## 2024-03-08 - Hardcoded API Key Exposure in genai.js
**Vulnerability:** A hardcoded Gemini API key (`AIzaSyAFaEgh5keyOrfcKvW3kwzsFkBSjydoOyo`) was present as a fallback in `api/genai.js`.
**Learning:** Even as a fallback, hardcoding secrets in source code risks them being checked into version control and exposed to anyone with access to the repository.
**Prevention:** Rely entirely on environment variables for sensitive credentials. Fail securely if the required environment variable is missing rather than falling back to a hardcoded string.
