## 2026-04-20 - Removed Hardcoded Gemini API Key Fallback
**Vulnerability:** A hardcoded Gemini API key ('AIzaSy...') was present as a fallback in the 'api/genai.js' serverless function. This is a critical security vulnerability that exposes secrets to anyone with access to the source code.
**Learning:** Relying on hardcoded secrets for fallback mechanisms breaks the principle of securely managing credentials through environment variables.
**Prevention:** Ensure that all sensitive keys strictly require environment variables (e.g. 'process.env.API_KEY') and fail securely when they are absent instead of hardcoding fallback values.
