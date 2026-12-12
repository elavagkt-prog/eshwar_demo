
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error(
    "GEMINI_API_KEY is missing. Please check your .env file."
  );
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Convert text into embeddings
export const createEmbedding = async (text, taskType) => {
  try {
    const response = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: text,
      config: {
        taskType
      }
    });

    const embedding = response.embeddings?.[0]?.values;

    if (!embedding) {
      throw new Error("Failed to generate text embedding");
    }

    return embedding;
  } catch (error) {
    console.error("Embedding Error:", error.message);
    throw error;
  }
};

// Generate answer using Gemini
export const generateAnswer = async (question, context) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
Answer using only the following document information.

Document:
${context}

Question:
${question}

If the answer is not available,
say "Answer not found in the uploaded document."
      `
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Answer Error:", error.message);
    throw error;
  }
};
