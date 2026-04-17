## 2024-04-17 - Hardcoded API Key in Serverless Function
**Vulnerability:** Found a hardcoded Google Gemini API key (`AIzaSy...`) acting as a fallback for `process.env.API_KEY` in `api/genai.js`.
**Learning:** Fallback credentials in code bypass environment-based configuration management and expose sensitive keys to source control, creating a critical credential leak.
**Prevention:** Never use hardcoded secrets as fallbacks. Always fail securely if required environment variables are missing, ensuring error responses do not leak system details.
