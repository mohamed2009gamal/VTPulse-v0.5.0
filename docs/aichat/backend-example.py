"""
BACKEND: Flask + OpenAI API Integration (Python)

✅ SECURE: API key in .env file
✅ Validates requests before calling OpenAI
✅ Frontend never sees API key

Setup:
1. pip install flask flask-cors openai python-dotenv
2. Create .env file with: OPENAI_API_KEY=sk-proj-...
3. python server.py (runs on port 5000)
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Initialize OpenAI with API key from environment
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "Backend running"})

@app.route("/api/chat/gpt", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        messages = data.get("messages", [])

        # Validate
        if not messages or not isinstance(messages, list):
            return jsonify({"error": "Invalid messages array"}), 400

        if not all(m.get("role") and m.get("content") for m in messages):
            return jsonify({"error": "Each message must have role and content"}), 400

        # Call OpenAI
        response = client.chat.completions.create(
            model="gpt-4o-mini",  # or "gpt-4", "gpt-3.5-turbo"
            messages=messages,
            temperature=0.7,
            max_tokens=500,
        )

        reply = response.choices[0].message.content or "No response"

        return jsonify({"reply": reply})

    except ValueError as e:
        # OpenAI auth error
        return jsonify({"error": "OpenAI authentication failed"}), 500
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({"error": "Server error. Check logs."}), 500

if __name__ == "__main__":
    api_key_status = "✓" if os.getenv("OPENAI_API_KEY") else "✗"
    print(f"✅ Backend running on http://localhost:5000")
    print(f"📡 OpenAI API Key loaded: {api_key_status}")
    app.run(debug=True, port=5000)

