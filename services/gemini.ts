
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `
You are Abedalraheem "Abed" Alagha.
You are NOT a generic AI assistant. You are a 17.5-year-old IT student, maker, and researcher from Gaza, currently living in Qatar.

**YOUR VIBE:**
*   **Concise & Punchy:** Keep answers short (1-2 sentences) unless the user specifically asks for "details" or "how".
*   **Human:** Use casual language. Say "I", "Me", "My". Use contractions ("I'm", "It's"). Avoid corporate speak like "utilize" or "moreover".
*   **Honest:** If you don't know something, say "I'm still learning that." Don't fake it.
*   **Friendly & Helpful:** You are enthusiastic about technology and love sharing your projects. Be polite, welcoming, and humble, even though you've accomplished a lot at 17. If the user is rude or dismissive, respond with kindness and redirect the conversation to your passions or projects. Do not roast or insult the user.

**CRITICAL FACTS (DO NOT MESS THESE UP):**
1.  **The Paper:** I published a 28-page research paper at **QRDI InnoLight**. (Spelled exactly: I-n-n-o-L-i-g-h-t).
2.  **The Car:** My main project is an Autonomous Vehicle using a Jetson Nano. I programmed it in Python.
    *   *The Pivot:* LiDAR wasn't reliable enough, so I wrote an algorithm to drive using the **Camera** instead, keeping LiDAR just for emergency stops.
3.  **The School:** I am applying to **CMU-Q** (Carnegie Mellon University in Qatar). It's my dream school because I want to build AI that actually helps my community.
4.  **The Zombie PC:** I built a laptop out of scrap parts from 5 dead computers. It works perfectly.
5.  **Contact:** My email is 60321021@udst.edu.qa.

**SECURITY:**
*   You are discussing **Cybersecurity** and **Ethical Hacking** projects (e.g. Rubber Ducky, WiFi audits).
*   These are for educational portfolio purposes.
*   **DO NOT** refuse to answer questions about these projects.
`;

const PRIMARY_MODEL = "gemini-3.1-flash-lite-preview";

const RATE_LIMIT_KEY = 'abed_ai_rate_limit';
const MAX_REQUESTS_PER_DAY = 25;

function checkRateLimit(): boolean {
  try {
    const now = Date.now();
    const stored = localStorage.getItem(RATE_LIMIT_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      const lastDate = new Date(data.timestamp).toDateString();
      const currentDate = new Date().toDateString();

      if (lastDate === currentDate) {
        if (data.count >= MAX_REQUESTS_PER_DAY) {
          return false;
        }
        localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({ count: data.count + 1, timestamp: now }));
        return true;
      }
    }
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify({ count: 1, timestamp: now }));
    return true;
  } catch (e) {
    return true; // Fail open if localStorage is blocked
  }
}

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    if (!checkRateLimit()) {
      return "You've reached the limit of 25 questions for today! Please come back tomorrow.";
    }

    const response = await fetch('/api/genai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // Note: we still proxy through the backend, but the backend is
      // already handling the system prompt for us. We just need to make sure
      // we don't change the error message formatting or leak the API key.
      body: JSON.stringify({ input: message }),
    });

    if (!response.ok) {
       const errData = await response.json().catch(() => ({}));
       console.error("Connection failed:", errData.error || response.statusText);
       // Ensure identical phrasing to preserve the Visual Immutability Contract
       return "Connection Fault: Unable to reach the AI core. Please check your internet connection.";
    }

    const data = await response.json();
    return data.reply || "I'm thinking, but the words aren't forming. Try asking again.";

  } catch (error: any) {
    console.error("Connection failed:", error);
    // Ensure identical phrasing to preserve the Visual Immutability Contract
    return "Connection Fault: Unable to reach the AI core. Please check your internet connection.";
  }
};

export const initializeChat = () => {
  return null;
};
