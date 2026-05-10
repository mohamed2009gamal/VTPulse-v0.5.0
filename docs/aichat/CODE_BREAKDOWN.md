# 🔍 AIChat CODE BREAKDOWN — Line-by-Line

## Frontend: AIChat.jsx (185 lines)

### Imports & Setup (L1-13)
```jsx
// React hooks + local CSS
import React, { useState, useEffect, useRef, useCallback } from "react";
import "./AIChat.css";

// State: Chat visibility, scroll, conversation, input, loading
const [showChat, setShowChat] = useState(false);
const [scrolled, setScrolled] = useState(false);
const [messages, setMessages] = useState([{from:"bot",text:"Hey 👋..."}]);
const [input, setInput] = useState("");
const [isLoading, setIsLoading] = useState(false);
const messagesEndRef = useRef(null);
```

### useEffect #1: Scroll Listener (L15-19)
```jsx
useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 100);
  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);
// Shows FAB only after scrolling 100px
```

### useEffect #2: Auto-scroll (L22-25)
```jsx
useEffect(() => {
  if (!showChat) return;
  messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
}, [messages, showChat]);
// Auto-scrolls to bottom on new messages
```

### handleSend() — THE CORE (L27-89)
```jsx
const handleSend = useCallback(async () => {
  if (!input.trim() || isLoading) return;  // L28: Guard

  // L30-34: Optimistic UI update
  const userMessage = input;
  setInput("");  
  const newMessages = [...messages, { from: "user", text: userMessage }];
  setMessages(newMessages);
  setIsLoading(true);

  // L36-40: Transform for OpenAI format  
  const conversation = newMessages.slice(1).map((m) => ({
    role: m.from === "user" ? "user" : "assistant",
    content: m.text,
  }));

  // L42-59: Secure backend fetch
  const response = await fetch("http://localhost:5000/api/chat/gpt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: conversation }),
  });

  // L61-76: Handle success/error
  const data = await response.json();
  if (response.ok) {
    setMessages(prev => [...prev, {from:"bot", text: data.reply}]);
  } else {
    // Error bubble
    setMessages(prev => [...prev, {from:"bot", text: `Error: ${data.error}`}]);
  }

  // L77-88: Catch + finally
}, [input, messages, isLoading]);
```

### JSX Rendering (L98-181)
```
100-122: FAB button (!showChat && scrolled)
124-129: Backdrop (click to close)
131-179: Modal (.ai-chat.open)
  ├─ 137-147: Header ("AI ASSISTANT" + ✕)
  ├─ 150-158: Messages (.msg.user/.bot)
  └─ 160-178: Input + SEND
184: export default AIChat;
```

## Backend: backend-example.js (96 lines)

### Setup (L14-29)
```js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { OpenAI } = require("openai");

app.use(cors()); app.use(express.json());
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
```

### POST /api/chat/gpt (L51-90)
```js
app.post("/api/chat/gpt", async (req, res) => {
  const { messages } = req.body;  // L52
  
  // L54-62: Strict validation
  if (!Array.isArray(messages) || !messages.length) {
    return res.status(400).json({error: "Invalid messages"});
  }
  
  // L68-74: OpenAI call
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages,
    temperature: 0.7,
    max_tokens: 500  // ~100 words
  });
  
  // L76: Extract
  const reply = response.choices[0].message.content;
  res.json({ reply });  // L78
});
```

## Message Flow ASCII
```
User types → handleSend() → optimistic UI
                 ↓
            fetch("/api/chat/gpt")
                 ↓
Backend validates → OpenAI gpt-4o-mini
                 ↓
            {reply: "..."} → add bot msg
                 ↓
            useEffect → scrollToBottom
```

**Docs folder ready: `docs/aichat/` 🚀**

