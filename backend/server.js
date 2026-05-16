const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const healthRoutes = require("./routes/healthRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/", (req, res) => {
  res.json({
    app: "SwasthyaSetu_AI",
    message: "Gemma 4 Powered Safe Health & Science Guidance Assistant",
    status: "running",
  });
});

app.use("/api/health", healthRoutes);

const PORT = process.env.PORT || 5200;

app.listen(PORT, () => {
  console.log("====================================");
  console.log("SwasthyaSetu_AI Backend Running");
  console.log(`Backend URL: http://localhost:${PORT}`);
  console.log("====================================");
});