# 🛣️ ROUTES REFERENCE — API SPEC

## Backend Endpoints (localhost:5000)

### `GET /health`
**Purpose**: Status check  
**Response**: `200 { "status": "Backend running" }`  
**cURL**:
```bash
curl http://localhost:5000/health
```

### `POST /api/chat/gpt` ⭐ MAIN ROUTE
**Purpose**: Send conversation → Get AI reply  

**Request**:
```
Content-Type: application/json
Body:
{
  "messages": [
    {"role": "user", "content": "Hello"},
    {"role": "assistant", "content": "Hi!"},
    {"role": "user", "content": "What's React?"}
  ]
}
```

**Validation Rules**:
- `messages`: Array (required)
- `messages.length > 0`
- Every msg: `role` AND `content` strings
- **Status**: 400 if invalid

**Responses**:
```
200 OK:
{ "reply": "React is a JavaScript library..." }

400 Bad Request:
{ "error": "Invalid messages array" }

401 Unauthorized:
{ "error": "OpenAI authentication failed" }

429 Too Many Requests:
{ "error": "Rate limited" }

500 Internal:
{ "error": "Server error" }
```

**JavaScript fetch** (from AIChat.jsx):
```js
fetch("http://localhost:5000/api/chat/gpt", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ messages: conversation })
})
```

**Full Conversation Test**:
```bash
curl -X POST http://localhost:5000/api/chat/gpt \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Explain React hooks"},
      {"role": "assistant", "content": "Hooks let you..."},
      {"role": "user", "content": "Give useState example"}
    ]
  }'
```

## Production Notes
- **Deploy**: Vercel/Render (env vars)
- **Rate limit**: Add `express-rate-limit` 
- **Auth**: Add JWT middleware
- **Logs**: Winston/Morgan

**Endpoint ready for testing! 🔧**

