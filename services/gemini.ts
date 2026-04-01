
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    // 🛡️ SECURITY FIX: Proxy to backend to hide GEMINI_API_KEY from frontend
    const response = await fetch('/api/genai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ input: message }),
    });

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    const data = await response.json();
    return data.reply || "I'm thinking, but the words aren't forming. Try asking again.";

  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Connection failed:", error.message);
    } else {
      console.error("Connection failed:", error);
    }
    return "Connection Fault: Unable to reach the AI core. Please check your internet connection.";
  }
};

export const initializeChat = () => {
  return null;
};
