# 🏎️ AIChat QUICK REFERENCE ⭐ START HERE

## 📊 State Variables (AIChat.jsx L5-12)
```jsx
showChat: boolean (modal visible)
scrolled: boolean (window.scrollY > 100)
messages: [{from: "user/bot", text: "..."}] (conversation)
input: string (current message)
isLoading: boolean (API call)
messagesEndRef: ref (auto-scroll anchor)
```

## 🎛️ Event Handlers
| Handler | Location | Purpose |
|---------|----------|---------|
| `handleSend` | L27-89 | Send message, API call, error handling |
| `handleKeyDown` | L91-96 | Enter → send (no Shift) |
| FAB click | JSX L100 | `setShowChat(true)` |
| Close X | JSX L142 | `setShowChat(false)` |

## 🛣️ Backend Routes (default port 5000)
```
GET  /health          → {"status": "Backend running"}
POST /api/chat/gpt    → {reply: "AI response"}
```

**cURL Test**:
```bash
curl -X POST http://localhost:5000/api/chat/gpt \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Hi"}]}'
```

## 💾 Copy-Paste Snippets

**Add to App.jsx**:
```jsx
import AIChat from './components/AIChat';
<AIChat />
```

**Backend .env**:
```
OPENAI_API_KEY=sk-proj-...
PORT=5000
```

**Start Backend** (Node):
```bash
cd backend && npm i express cors openai dotenv
cp docs/aichat/backend-example.js server-aichat.js
OPENAI_API_KEY=sk-... node server-aichat.js
```

## 🚨 Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| "Network error" | Backend not running or wrong port | Start backend and/or set `REACT_APP_BACKEND_PORT` (or `VITE_API_URL`) |
| "No response from AI" | No API key | Check `.env` |
| Modal not opening | z-index conflict | CSS z:10010 |
| No scroll | Missing ref | L12 & L157 |
| CORS error | Missing middleware | `app.use(cors())` |

## 📏 File Sizes
- AIChat.jsx: 185 lines
- AIChat.css: 320 lines  
- backend.js: 96 lines
- backend.py: 68 lines

**Total: ~16KB production-ready! 🚀**

