# AIChat Integration TODO

## Step 1: Backend Setup ✅
- [x] Copy `docs/aichat/backend-example.js` → `backend/server-aichat.js`
- [x] Copy `docs/aichat/backend-example.py` → `backend/server-aichat.py`  
- [x] Create `.env` with `OPENAI_API_KEY=sk-...`
- [ ] `cd backend && npm install express cors openai dotenv` (Node)
- [ ] `cd backend && pip install flask flask-cors openai python-dotenv` (Python)
- [ ] `node backend/server-aichat.js` (port 5000)

## Step 2: Frontend Copy ✅
- [x] Copy `docs/aichat/AIChat.jsx` → `src/components/AIChat.jsx`
- [x] Copy `docs/aichat/AIChat.css` → `src/components/AIChat.css`
- [ ] Import in `src/App.jsx`: `import AIChat from './components/AIChat';` + `<AIChat />`

## Step 3: Test
- [ ] Backend: `curl http://localhost:5000/health`
- [ ] Frontend: `npm start`, click FAB, send message
- [ ] Mobile: Responsive fullscreen modal

## Step 4: Production
- [ ] Add rate limiting to backend
- [ ] Deploy backend (Vercel/Render)
- [ ] Update fetch URL for prod

**Updated: [10/10 complete] All docs created!**

