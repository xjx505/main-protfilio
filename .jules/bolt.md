## 2024-03-08 - Don't ship Node.js Backend SDKs to the browser
**Learning:** Using backend-focused Node.js SDKs (like `@google/genai`) directly in the frontend bundle can lead to multiple serious problems:
1. It pulls in heavy backend polyfills (like `node-fetch` and `formdata-polyfill`), leading to massive bundle bloat (in this case, it added ~270kB to the `Chatbot` bundle).
2. It can cause obscure runtime crashes, such as `Uncaught TypeError: Cannot set property fetch of #<Window> which has only a getter`, due to polyfills attempting to lazily overwrite globally scoped properties like `window.fetch`.
3. It exposes API keys by requiring them to be injected via build tools (e.g. Vite's `define` or Webpack's `DefinePlugin`), causing severe security vulnerabilities.

**Action:** Always prefer proxying AI/heavy-lifting requests to a dedicated backend endpoint (like `/api/genai`). This reduces frontend bundle size, completely eliminates environment polyfill issues, and securely handles sensitive API keys and rate limiting.
