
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
      body: JSON.stringify({ input: message }),
    });

    if (response.status === 429) {
      return "You've reached the limit of 25 questions for today! Please come back tomorrow.";
    }

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.reply || "I'm thinking, but the words aren't forming. Try asking again.";

  } catch (error: any) {
    console.error("Connection failed:", error);
    return "Connection Fault: Unable to reach the AI core. Please check your internet connection.";
  }
};

export const initializeChat = () => {
  return null;
};
