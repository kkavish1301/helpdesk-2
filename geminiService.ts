import { GoogleGenAI } from "@google/genai";

// Fix: Always use named parameter for apiKey and directly access process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTicketSummary = async (subject: string, description: string, comments: string[]) => {
  try {
    const prompt = `
      As a senior support engineer, provide a concise summary and suggested next steps for this ticket.
      Subject: ${subject}
      Description: ${description}
      Recent Comments: ${comments.join(' | ')}
      
      Output JSON format:
      {
        "summary": "Brief 1-2 sentence summary",
        "nextSteps": ["step 1", "step 2"],
        "sentiment": "Neutral/Positive/Angry",
        "suggestedCategory": "Technical/Billing/Feature Request"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    // Fix: Access response.text property directly (not as a method) and handle potential undefined
    const text = response.text;
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.error("Gemini summary failed:", error);
    return null;
  }
};

export const generateSmartReply = async (ticketContext: string, lastUserMessage: string) => {
  try {
    const prompt = `
      Context: ${ticketContext}
      Last Customer Message: ${lastUserMessage}
      
      Generate a professional, empathetic, and solution-oriented reply as a support agent.
      Keep it brief and helpful.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    // Fix: Access response.text property directly and provide fallback
    return response.text || "I am looking into this issue for you.";
  } catch (error) {
    console.error("Gemini smart reply failed:", error);
    return "I am looking into this issue for you.";
  }
};