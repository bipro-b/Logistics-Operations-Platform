import express from "express";
import cors from "cors";
import 'dotenv/config';
import driverRoutes from "./routes/driverRoutes.js";
import loadRoutes from "./routes/loadRoutes.js";
import aiRoutes from "./routes/aiRoutes.js"
import agentRoutes from "./routes/agentRoutes.js";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/drivers", driverRoutes);
app.use("/api/loads", loadRoutes);
app.use("/api/ai", aiRoutes);


app.use("/api/agent", agentRoutes);

export default app;