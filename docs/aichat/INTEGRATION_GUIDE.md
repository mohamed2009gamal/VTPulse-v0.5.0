# 🚀 INTEGRATION GUIDE — Step-by-Step

## 1. Backend Setup (5 min)

### Option A: Node.js
```bash
cd backend
npm init -y
npm i express cors openai dotenv
cp ../docs/aichat/backend-example.js server-aichat.js
cp ../docs/aichat/.env.example .env
# Edit .env: OPENAI_API_KEY=sk-proj-...
node server-aichat.js
```
**Test**: `curl http://localhost:5000/health`

### Option B: Python
```bash
cd backend
pip install flask flask-cors openai python-dotenv
cp ../docs/aichat/backend-example.py server-aichat.py
cp ../docs/aichat/.env.example .env
python server-aichat.py
```

## 2. Frontend Setup (2 min)
```bash
# Copy files
cp docs/aichat/AIChat.jsx src/components/
cp docs/aichat/AIChat.css src/components/

# Add to src/App.jsx
import AIChat from './components/AIChat';
function App() {
  return (
    <div className="App">
      {/* Your app */}
      <AIChat />
    </div>
  );
}
```

## 3. Run & Test (1 min)
```bash
npm start  # Frontend:3000
# Backend already running:5000
```
1. Scroll down → Click blue **AI** FAB
2. Type "Hello" → **SEND** or Enter
3. See bot reply appear

## 4. Troubleshooting
| Issue | Fix |
|-------|-----|
| "Network error" | Backend not running or wrong port — set `REACT_APP_BACKEND_PORT` (or `VITE_API_URL`) |
| Blank replies | Check OPENAI_API_KEY |
| Modal hidden | Check z-index conflicts |
| No styles | Import AIChat.css in component |

## 5. Customization
```
FAB pos: AIChat.css L29 (bottom/right)
Colors: AIChat.css L1 (CSS vars)
Model: backend L70 ("gpt-4o-mini")
Tokens: backend L73 (max_tokens)
```

## 6. Deploy
```
Frontend: Vercel/Netlify
Backend: Render/Heroku (env vars)
Update fetch URL: const API_URL = import.meta.env.VITE_API_URL || "localhost:5000"
```

**Production ready! Follow steps 1-3 🚀**

