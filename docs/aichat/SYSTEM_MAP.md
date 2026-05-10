# AIChat: Complete System Map & Code Index

## 📚 Document Overview

**6 guides created**:

1. **QUICK_REFERENCE.md** ⭐ One-page cheat sheet
2. **CODE_BREAKDOWN.md** 🔍 Line-by-line explanation
3. **ROUTES_REFERENCE.md** 🛣️ API spec + examples
4. **INTEGRATION_GUIDE.md** 🚀 Step-by-step setup
5. **AIChat.jsx** ⚛️ React component (copy to src/)
6. **AIChat.css** 🎨 Styles (copy to src/)

**Backend**:
- backend-example.js (Node.js)
- backend-example.py (Python)
- .env.example

## 🗺️ Complete Code Index

### Frontend (AIChat.jsx - 185 lines)
```
Line 1-2: Imports (React hooks)
5-12: State (showChat, messages[], input, isLoading)
15-19: useEffect(scroll listener)
22-25: useEffect(auto-scroll)
27-89: handleSend() ← MAIN LOGIC
91-96: handleKeyDown(Enter)
98-181: JSX (FAB→Modal)
```

### CSS (AIChat.css - 320 lines)
```
1-23: Variables (red/blue/black, fonts)
27-54: .ai-fab (fixed button)
97-105: .ai-chat-backdrop
109-170: .ai-chat (CENTERED modal)
172-195: .ai-chat-header (gradient)
216-238: .msg.user/.bot
240-265: .ai-chat-input
```

### Backend Node.js (96 lines)
```
14-29: Express setup + OpenAI
32-34: GET /health
51-90: POST /api/chat/gpt ← VALIDATION + OpenAI
```

### Backend Python (68 lines)
```
14-26: Flask setup + OpenAI
28-30: GET /health
32-62: POST /api/chat/gpt
```

## 🔄 Code Flow Diagram
```
User click FAB → showChat=true → Modal opens (z:10010)

Type message → Enter/SEND → handleSend():
├─ Add to messages[] (UI instant)
├─ Build conversation (skip greeting)  
├─ POST localhost:5000/api/chat/gpt
│
Backend:
├─ Validate messages array
├─ OpenAI gpt-4o-mini (temp 0.7, max 500)
└─ Return {reply: "..."}
│
Frontend:
├─ Add bot message
└─ Auto-scroll (useEffect)
```

## 📍 Feature Locations

| Feature | File:Line |
|---------|-----------|
| Send message | AIChat.jsx:27 |
| Validate input | backend.js:54 |
| OpenAI call | backend.js:68 |
| Auto-scroll | AIChat.jsx:22 |
| FAB position | AIChat.css:29 |
| Modal center | AIChat.css:114 |

## 🧪 Test Commands
```bash
# Backend health
curl http://localhost:5000/health

# Single message
curl POST localhost:5000/api/chat/gpt -d '{"messages":[{"role":"user","content":"test"}]}'
```

## ✅ Checklist
- [ ] Backend port 5000 running
- [ ] .env OPENAI_API_KEY set
- [ ] AIChat.jsx imported in App.jsx
- [ ] Styles responsive (mobile FS)
- [ ] No console errors

**Files ready in `docs/aichat/` → Copy to `src/` + `backend/` 🚀**

