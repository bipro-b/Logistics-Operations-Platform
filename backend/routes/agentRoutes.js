import express from "express";
import { runDispatchAgent } from "../controllers/agentController.js";

const router = express.Router();

router.post("/dispatch", runDispatchAgent);

export default router;