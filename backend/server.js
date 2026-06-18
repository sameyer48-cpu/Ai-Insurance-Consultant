import { config } from "./src/config/env.js";
import express from "express";
import cors from "cors";
import consultationRoutes from "./src/routes/aiConsultationRoutes.js";

const app = express();

app.use(
  cors({
    origin: config.frontendOrigin,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "backend",
    model: config.claudeModel,
  });
});

app.use("/api/consultation", consultationRoutes);

app.listen(config.port, () => {
  console.log(`Mission 4 backend running on http://localhost:${config.port}`);
});

export default app;
