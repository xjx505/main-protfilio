# Sentinel Security Audit: Gemini Integration

## Visual Impact Assessment
Guaranteed zero user-facing impact.
This is an isolated internal documentation artifact explaining a critical vulnerability that cannot be safely patched without violating the strict visual and behavioral immutability contract.

## Vulnerability Details
The `services/gemini.ts` file acts as the primary service interface for the Gemini API used by the chatbot (`components/Chatbot.tsx`).
It instantiates the `GoogleGenAI` client using an environment variable (`process.env.GEMINI_API_KEY`).
When this frontend application is built using Vite, the API key logic may be compiled into the frontend bundle, allowing malicious actors to extract the key from the client-side source code.

This violates fundamental security practices:
1. Hardcoded / bundled secrets in client-side code.
2. Direct API calls from the browser to an external service, bypassing backend rate limits and IP security checks.

## Why this wasn't patched
There is an existing backend endpoint `/api/genai.js` designed to handle these requests securely. However, the system prompts defined in `/api/genai.js` differ fundamentally from the `SYSTEM_PROMPT` in `services/gemini.ts`.

Migrating `services/gemini.ts` to use `/api/genai.js` would require rewriting the backend prompt or risking significant behavioral changes to the AI personality and response style. Under the STRICT VISUAL IMMUTABILITY CONTRACT, we cannot alter the chatbot's perceived personality or responses. Therefore, no code was modified.
