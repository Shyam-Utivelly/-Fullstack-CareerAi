import dotenv from "dotenv";
dotenv.config();

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateAIResponse(instructions, input = "") {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is missing in .env");
    }

    let userInput = "";

    // Handle chatbot conversation history
    if (Array.isArray(input)) {
      userInput = input
        .map((item) => `${item.role}: ${item.content}`)
        .join("\n\n");
    } else {
      // Handle resume text or other string input
      userInput = String(input || "");
    }

    const prompt = userInput
      ? `${instructions}\n\nUSER INPUT:\n${userInput}`
      : instructions;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    const result = response.text;

    if (!result) {
      throw new Error("Gemini returned an empty response");
    }

    return result;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}