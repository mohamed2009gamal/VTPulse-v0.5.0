/*
  BACKEND: Express + OpenAI API Integration
  
  ✅ SECURE: API key stored in .env (never in frontend)
  ✅ Validates requests before calling OpenAI
  ✅ Frontend never sees raw API key
  
  Setup:
  1. npm install express cors openai dotenv
  2. Create .env file with: OPENAI_API_KEY=sk-proj-...
  3. node server.js (runs on port 5000)
*/

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { OpenAI } = require("openai");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Backend running" });
});

/*
  POST /api/chat/gpt
  
  Body: {
    messages: [
      { role: "user", content: "Hello" },
      { role: "assistant", content: "Hi!" },
      ...
    ]
  }
  
  Response: {
    reply: "Assistant's response"
  }
*/
app.post("/api/chat/gpt", async (req, res) => {
  try {
    const { messages } = req.body;

    // Validate
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Invalid messages array" });
    }

    // Validate each message
    if (!messages.every((m) => m.role && m.content)) {
      return res.status(400).json({ error: "Each message must have role and content" });
    }

    // Rate limit (optional): check IP, user ID, etc.
    // ...

    // Call OpenAI
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini", // or "gpt-4", "gpt-3.5-turbo"
      messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = response.choices[0]?.message?.content || "No response";

    res.json({ reply });
  } catch (error) {
    console.error("OpenAI error:", error.message);

    if (error.status === 401) {
      res.status(500).json({ error: "OpenAI authentication failed" });
    } else if (error.status === 429) {
      res.status(429).json({ error: "Rate limited. Try again later." });
    } else {
      res.status(500).json({ error: "Server error. Check logs." });
    }
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
  console.log(`📡 OpenAI API Key loaded: ${process.env.OPENAI_API_KEY ? "✓" : "✗"}`);
});

