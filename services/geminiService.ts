
import { GoogleGenAI, Type } from "@google/genai";
import { GeminiBotResponse, Message, RiskLevel } from "../types";
import { SYSTEM_INSTRUCTION } from "../constants";

const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
};

export const getBotResponse = async (
  history: Message[],
  userInput: string
): Promise<GeminiBotResponse> => {
  const ai = getAIClient();
  
  // Convert our history format to Gemini parts
  const contents = history.map(msg => ({
    role: msg.sender === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }]
  }));

  // Add the latest user message
  contents.push({
    role: 'user',
    parts: [{ text: userInput }]
  });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            content: { type: Type.STRING },
            riskLevel: { 
              type: Type.STRING,
              description: "The assessed risk level of the user" 
            },
            suggestedResources: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING } 
            }
          },
          required: ["content", "riskLevel"]
        }
      },
    });

    const result = JSON.parse(response.text || '{}');
    return {
      content: result.content || "I'm here for you. How else can I support you?",
      riskLevel: result.riskLevel as RiskLevel || RiskLevel.LOW,
      suggestedResources: result.suggestedResources || []
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      content: "I'm having a little trouble connecting right now, but I want you to know I'm still here for you. If this is an emergency, please contact a hotline.",
      riskLevel: RiskLevel.LOW
    };
  }
};
