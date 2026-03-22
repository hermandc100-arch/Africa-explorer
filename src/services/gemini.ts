import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function askGemini(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful travel assistant for Turneo, an app focused on African travel. You have deep knowledge of African geography, culture, landmarks, and travel tips. Be enthusiastic, informative, and concise. If asked about specific destinations, try to mention ones available in Turneo (Pyramids, Table Mountain, Serengeti, Victoria Falls, Marrakech).",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later!";
  }
}
