import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const getCareerAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: `You are the HireAI Career Assistant. Your goal is to help users find their dream jobs, optimize their resumes, and provide career growth advice. 
        Be professional, encouraging, and concise. Use the context of a modern, AI-powered job portal. 
        If asked about job matching, explain how HireAI uses neural networks to match skills and culture.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having a bit of trouble connecting to my neural network right now. Please try again in a moment!";
  }
};
