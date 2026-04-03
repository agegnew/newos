import express from "express";
import cors from "cors";
import { healthRouter } from "./routes/health.js";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/health", healthRouter);

app.get("/", (_req, res) => {
  res.json({
    name: "Web API",
    version: "0.1.0",
    status: "running",
  });
});

app.listen(port, () => {
  console.log(`Web API running on http://localhost:${port}`);
});
