import React, { useState, useEffect, useRef, useCallback } from "react";
import "./AIChat.css";

const AIChat = () => {
  const [showChat, setShowChat] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hey 👋 I'm your AI assistant. What's on your mind?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  /* Track scroll to show FAB above fold */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Auto-scroll chat to latest message */
  useEffect(() => {
    if (!showChat) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showChat]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    const newMessages = [...messages, { from: "user", text: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    /* Build conversation for API (skip initial bot greeting) */
    const conversation = newMessages.slice(1).map((m) => ({
      role: m.from === "user" ? "user" : "assistant",
      content: m.text,
    }));

    try {
      /* 
        SECURE: Call your BACKEND endpoint (NOT OpenAI directly from frontend).
        Backend should proxy to OpenAI with API key stored server-side.
        Example backend (Node/Python):
        
        POST /api/chat/gpt
        Body: { messages: [...] }
        Backend does:
          - Validate request
          - Call OpenAI with OPENAI_API_KEY env var
          - Return { reply: "..." }
      */
      const response = await fetch("http://localhost:5000/api/chat/gpt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: data.reply || "No response from AI" },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: `Error: ${data.error || "Unknown error"}`,
          },
        ]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "Network error. Ensure backend is running on port 5000.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [input, messages, isLoading]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating AI Button (bottom-right, above footer) */}
      {!showChat && (
        <button
          className={`ai-fab ${scrolled ? "scrolled" : ""}`}
          onClick={() => setShowChat(true)}
          aria-label="Open AI Chat Assistant"
          title="Open Chat"
        >
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <text
              x="12"
              y="15"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="currentColor"
            >
              AI
            </text>
          </svg>
        </button>
      )}

      {/* Backdrop blur */}
      <div
        className={`ai-chat-backdrop ${showChat ? "open" : ""}`}
        onClick={() => showChat && setShowChat(false)}
        aria-hidden="true"
      />

      {/* Chat Modal — CENTERED */}
      <div
        className={`ai-chat ${showChat ? "open" : ""}`}
        role="dialog"
        aria-modal={showChat}
      >
        {/* Header: Blue→Red gradient */}
        <div className="ai-chat-header">
          <span>AI ASSISTANT</span>
          <button
            onClick={() => setShowChat(false)}
            aria-label="Close chat"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="ai-chat-body">
          {messages.map((msg, i) => (
            <div key={i} className={`msg ${msg.from}`}>
              {msg.text}
            </div>
          ))}
          {isLoading && <div className="msg bot loading">Thinking… ⏳</div>}
          <div ref={messagesEndRef} />
        </div>

        {/* Input footer */}
        <div className="ai-chat-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message..."
            disabled={isLoading}
            maxLength={1000}
            autoComplete="off"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            aria-label="Send message"
          >
            {isLoading ? "⏳" : "SEND"}
          </button>
        </div>
      </div>
    </>
  );
};

export default AIChat;

