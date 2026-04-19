import express from "express";
import { askAssistant, askRAG, saveDocument, summarizeText } from "../controllers/aiController.js";

const router = express.Router();

router.post("/ask", askAssistant);
router.post("/document", saveDocument);
router.post("/summarize", summarizeText);
router.post("/rag", askRAG);

export default router;