import React, { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [showChat, setShowChat] = useState(false);

  const toggleChat = () => {
    setShowChat(prev => !prev);
  };

  return (
    <ChatContext.Provider value={{ showChat, toggleChat }}>
      {children}
    </ChatContext.Provider>
  );
};

