import dotenv from 'dotenv';
dotenv.config();
import { generateAIResponse } from './utils/aiService.js';

async function test() {
  console.log("GEMINI KEY LOADED:", !!process.env.GEMINI_API_KEY);
  console.log("GEMINI KEY LENGTH:", process.env.GEMINI_API_KEY?.length);
  console.log("KEY START:", process.env.GEMINI_API_KEY?.substring(0, 7));

  const reply = await generateAIResponse("Say hello, I am CareerMate AI in one line");
  console.log("AI RESPONSE:", reply);
  console.log("AI TEST PASSED - SUCCESS");
}
test();