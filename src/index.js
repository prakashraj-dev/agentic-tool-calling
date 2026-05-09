import express from "express";
import { executeAgent } from "./agent.js";

const app = express();
const PORT = 3001;

// ──────────────────────────────────────────────
// Middleware
// ──────────────────────────────────────────────
app.use(express.json());

// ──────────────────────────────────────────────
// POST /agent — single endpoint for all queries
// ──────────────────────────────────────────────
app.post("/agent", async (req, res) => {
  const { query } = req.body;

  // Validate input
  if (!query || typeof query !== "string" || query.trim().length === 0) {
    return res.status(400).json({
      error: "Missing or invalid 'query' field. Please provide a non-empty string.",
    });
  }

  try {
    const response = await executeAgent(query.trim());
    return res.json({ query, response });
  } catch (error) {
    console.error(`❌ Server Error: ${error.message}`);
    return res.status(500).json({
      error: "An error occurred while processing your query.",
      details: error.message,
    });
  }
});

// ──────────────────────────────────────────────
// Start the server
// ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Agentic Tool-Calling System running on http://localhost:${PORT}`);
  console.log(`📡 Endpoint: POST http://localhost:${PORT}/agent`);
  console.log(`${"─".repeat(50)}\n`);
});
