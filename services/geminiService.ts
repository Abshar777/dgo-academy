
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getProjectPulse = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Generate a short, futuristic, and creative status report (max 20 words) for DGO Academy, which is currently under construction. Make it sound like an advanced AI is architecting a new educational dimension. Focus on 'Knowledge', 'Sync', or 'Dimension'.",
      config: {
        temperature: 0.9,
        topP: 0.95,
      },
    });
    return response.text?.trim() || "Initializing educational singularity...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "DGO dimension shift in progress. Stand by.";
  }
};

export const getAIExcuse = async (userQuestion: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user asked: "${userQuestion}". Answer as a witty, mysterious AI architect for DGO Academy explaining why the platform isn't finished yet. Use high-tech educational jargon mixed with cosmic metaphors. Keep it under 30 words.`,
      config: {
        temperature: 1.0,
      }
    });
    return response.text?.trim() || "The knowledge modules are currently being synchronized with the galactic library. Patience, scholar.";
  } catch (error) {
    return "The logic gates are slightly jammed with stardust. Try again soon.";
  }
}
