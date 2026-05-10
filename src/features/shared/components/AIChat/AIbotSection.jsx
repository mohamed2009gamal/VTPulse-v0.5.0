import React, { useEffect, useRef, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "../../../../contexts/ChatContext";
import "./Style.css";

const AIChat = () => {
  const { showChat, toggleChat } = useChat();
  const BACKEND_PORT = process.env.REACT_APP_BACKEND_PORT || 5000;
  const [scrolled, setScrolled] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "HEY. I'M HERE TO HELP. WHAT DO YOU NEED?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!showChat) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => inputRef.current?.focus(), 300);
  }, [messages, showChat]);

  // Lock body scroll when chat is open
  useEffect(() => {
    if (showChat) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [showChat]);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    const newMessages = [...messages, { from: "user", text: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    const conversation = newMessages.slice(1).map((m) => ({
      role: m.from === "user" ? "user" : "assistant",
      content: m.text,
    }));

    try {
      const response = await fetch("/api/chat/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          { from: "bot", text: data.reply || "NO RESPONSE." },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            from: "bot",
            text: `ERROR: ${data.error || "UNKNOWN ERROR"}`,
          },
        ]);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: `NETWORK ERROR. CHECK BACKEND (port ${BACKEND_PORT}).`,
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

  const clearChat = () => {
    setMessages([{ from: "bot", text: "HEY. I'M HERE TO HELP. WHAT DO YOU NEED?" }]);
  };

  return (
    <>
      {/* ─── BACKDROP ─── */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            className="vt-chat-backdrop"
            onClick={toggleChat}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* ─── CHAT MODAL ─── */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            className="vt-chat-modal"
            role="dialog"
            aria-modal={showChat}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Accent bar */}
            <div className="vt-chat-accent" />

            {/* Corner */}
            <div className="vt-chat-corner" />

            {/* ─── HEADER ─── */}
            <div className="vt-chat-header">
              <div className="vt-chat-header-left">
                <span className="vt-chat-header-bracket">[</span>
                <span className="vt-chat-header-title">AI ASSISTANT</span>
                <span className="vt-chat-header-bracket">]</span>
                <span className="vt-chat-header-status">
                  <span className="vt-chat-status-dot" />
                  ONLINE
                </span>
              </div>
              <div className="vt-chat-header-actions">
                <button
                  className="vt-chat-header-btn"
                  onClick={clearChat}
                  aria-label="Clear chat"
                  title="CLEAR"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                  </svg>
                </button>
                <button
                  className="vt-chat-header-btn vt-chat-close"
                  onClick={toggleChat}
                  aria-label="Close chat"
                  title="CLOSE"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* ─── MESSAGES ─── */}
            <div className="vt-chat-body">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  className={`vt-msg ${msg.from === "bot" ? "vt-msg-bot" : "vt-msg-user"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 }}
                >
                  <div className="vt-msg-inner">
                    <span className="vt-msg-label">
                      {msg.from === "bot" ? "[ AI ]" : "[ YOU ]"}
                    </span>
                    <span className="vt-msg-text">{msg.text}</span>
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div
                  className="vt-msg vt-msg-bot"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="vt-msg-inner">
                    <span className="vt-msg-label">[ AI ]</span>
                    <span className="vt-msg-loading">
                      <span className="vt-loading-dot" />
                      <span className="vt-loading-dot" />
                      <span className="vt-loading-dot" />
                    </span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* ─── INPUT ─── */}
            <div className="vt-chat-input">
              <div className="vt-chat-input-wrapper">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="SAY SOMETHING..."
                  disabled={isLoading}
                  maxLength={1000}
                  autoComplete="off"
                  className="vt-chat-input-field"
                />
                <button
                  className="vt-chat-send"
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                >
                  {isLoading ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                    </svg>
                  ) : (
                    <>
                      <span>SEND</span>
                      <span className="vt-send-arrow">→</span>
                    </>
                  )}
                </button>
              </div>
              <div className="vt-chat-input-bar" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChat;