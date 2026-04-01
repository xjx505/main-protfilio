## 2024-04-01 - [Vite Client-Side API Key Exposure]
**Vulnerability:** The Google Generative AI API Key (`GEMINI_API_KEY`) was being injected directly into the client-side bundle via the `define` block in `vite.config.ts`. This exposed the secret to any user inspecting the application bundle, posing a critical security risk.
**Learning:** Using Vite's `define` or `import.meta.env` with sensitive values effectively embeds those secrets into the JavaScript source shipped to the browser.
**Prevention:** Always proxy requests requiring sensitive API keys through a secure backend endpoint (like `/api/genai` in this project) where the key can be safely accessed server-side via environment variables (`process.env`) without exposing it to the frontend.
