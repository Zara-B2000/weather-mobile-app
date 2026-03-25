const express = require("express");
const cors = require("cors");
require("dotenv").config();

const weatherRoutes = require("./routes/weather");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      process.env.FRONTEND_URL || "http://localhost:3000",
    ],
    methods: ["GET"],
  })
);

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use("/api/weather", weatherRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`✅ Weather backend running on http://localhost:${PORT}`);
  console.log(`   GET /api/weather?lat=...&lon=...`);
  console.log(`   GET /api/weather?city=...`);
  console.log(`   GET /api/weather/search?q=...`);
});
