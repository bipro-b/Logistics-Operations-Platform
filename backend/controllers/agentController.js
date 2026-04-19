import { dispatchAgent } from "../services/agentService.js";

export const runDispatchAgent = async (req, res) => {
  const result = await dispatchAgent(req.body.loadId);
  res.json({ result });
};