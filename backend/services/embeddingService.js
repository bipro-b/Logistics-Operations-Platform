import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const createEmbedding = async (text) => {
  try {
    // USE THIS MODEL NAME
    const model = genAI.getGenerativeModel({ model: "gemini-embedding-001" });

    const result = await model.embedContent(text);
    return result.embedding.values;
  } catch (error) {
    console.error("EMBEDDING ERROR:", error.message);
    throw error; // This will show us the specific message
  }
};