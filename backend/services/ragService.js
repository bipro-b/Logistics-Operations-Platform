import Document from "../models/Document.js";
import { createEmbedding } from "./embeddingService.js";
import { cosineSimilarity } from "../utils/similarity.js";

export const retrieveRelevantDocs = async (query) => {
  const queryEmbedding = await createEmbedding(query);

  const docs = await Document.find();

  const scored = docs.map(doc => ({
    content: doc.content,
    score: cosineSimilarity(queryEmbedding, doc.embedding),
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};