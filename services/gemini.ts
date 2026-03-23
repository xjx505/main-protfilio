export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const response = await fetch('/api/genai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ input: message }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.reply || "I'm thinking, but the words aren't forming. Try asking again.";
  } catch (error: unknown) {
    console.error("Connection failed:", error instanceof Error ? error.message : String(error));
    return "Connection Fault: Unable to reach the AI core. Please check your internet connection.";
  }
};

export const initializeChat = () => {
  return null;
};
