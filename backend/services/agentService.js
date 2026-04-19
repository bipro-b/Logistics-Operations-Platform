import { generateAIResponse } from "./aiService.js";
import Driver from "../models/Driver.js";
import Load from "../models/Load.js";

export const dispatchAgent = async (loadId) => {
console.log(loadId);
  const load = await Load.findById(loadId);
  console.log("load",load);
  const drivers = await Driver.find({ status: "active" });

 const prompt = `
You are a logistics AI dispatcher.

Your job is to assign the best driver for a delivery.

Consider:
- Driver location vs pickup location
- Driver rating (higher is better)
- Driver experience
- Load priority

Load:
${JSON.stringify(load)}

Drivers:
${JSON.stringify(drivers)}

Return:
Best driver:
Reason:
Suggestion:
`;

  return await generateAIResponse(prompt);
};