import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Load hardcoded responses once
const responses = JSON.parse(fs.readFileSync("./responses.json", "utf-8"));

/**
 * Matching logic:
 * 1. Exact match
 * 2. User input contains key
 */
function findReply(message) {
  const text = message.toLowerCase().trim();

  // Exact match
  if (responses[text]) {
    return responses[text];
  }

  // Contains match
  for (const key of Object.keys(responses)) {
    if (key === "unknown") continue;

    if (text.includes(key)) {
      return responses[key];
    }
  }

  // Fallback
  return responses["unknown"];
}

app.post("/chat", (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.json({ reply: responses["unknown"] });
  }

  const reply = findReply(message);
  res.json({ reply });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
