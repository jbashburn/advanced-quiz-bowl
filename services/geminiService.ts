import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

// Initialize Gemini Client
// In a real app, ensure API_KEY is set in your environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateQuestionWithAI = async (
  courseName: string, 
  existingCount: number
): Promise<Omit<Question, 'id' | 'courseId'>> => {
  
  const model = "gemini-2.5-flash";

  const prompt = `Generate a challenging multiple-choice question for a university course titled "${courseName}".
  Do not duplicate basic concepts if possible.
  Provide 4 options and the correct answer code (A, B, C, or D).`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "The question text" },
            options: {
              type: Type.OBJECT,
              properties: {
                A: { type: Type.STRING },
                B: { type: Type.STRING },
                C: { type: Type.STRING },
                D: { type: Type.STRING },
              },
              required: ["A", "B", "C", "D"]
            },
            correctAnswer: { type: Type.STRING, enum: ["A", "B", "C", "D"] }
          },
          required: ["text", "options", "correctAnswer"]
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return data as Omit<Question, 'id' | 'courseId'>;
    }
    throw new Error("No data returned from Gemini");
  } catch (error) {
    console.error("Error generating question:", error);
    throw error;
  }
};
