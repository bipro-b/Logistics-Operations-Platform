import { generateAIResponse } from "../services/aiService.js";

import Document from "../models/Document.js";
import { buildContext } from "../utils/rag.js";
import { retrieveRelevantDocs } from "../services/ragService.js";
import { createEmbedding } from "../services/embeddingService.js";

export const askAssistant = async (req, res) => {
  try {
    const { prompt } = req.body;

    const response = await generateAIResponse(prompt);

    res.json({ response });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const saveDocument = async (req, res) => {
  const { text } = req.body;

  console.log(text);

  const embedding = await createEmbedding(text);

  const doc = await Document.create({
    content: text,
    embedding,
  });

  res.json(doc);
};

export const summarizeText = async (req, res) => {
  const summary = await generateAIResponse(`Summarize:\n${req.body.text}`);
  res.json({ summary });
};


export const askRAG = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const docs = await retrieveRelevantDocs(question);

    console.log("docs",docs);
    const context = docs.map(d => d.content).join("\n");
    console.log("context",context);
    const answer = await generateAIResponse(
      `Answer using this context:\n${context}\n\nQuestion: ${question}`
    );

    res.json({ answer });

  } catch (error) {
    console.error("RAG ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};