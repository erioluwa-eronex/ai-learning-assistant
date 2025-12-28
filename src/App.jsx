import React, { useState, useRef, useEffect } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import ThreeDAnimation from './components/ThreeDAnimation';

function App() {
  const [messages, setMessages] = useState(() => {
    // Load messages from localStorage if available
    const savedMessages = localStorage.getItem('chatMessages');
    return savedMessages ? JSON.parse(savedMessages) : [
      { id: 1, text: "Hello! I'm your AI assistant. How can I help you today?", sender: 'ai' }
    ];
  });
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isTypingEffect, setIsTypingEffect] = useState(false);
  const [theme, setTheme] = useState('dark');
  const messagesEndRef = useRef(null);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Clear chat history
  const clearChatHistory = () => {
    const confirmClear = window.confirm('Are you sure you want to clear the chat history?');
    if (confirmClear) {
      setMessages([
        { id: 1, text: "Hello! I'm your AI assistant. How can I help you today?", sender: 'ai' }
      ]);
      localStorage.removeItem('chatMessages');
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.body.className = newTheme;
  };

  // Export chat as text
  const exportChat = () => {
    const chatText = messages.map(msg => `[${msg.sender.toUpperCase()}] ${msg.text}`).join('\n\n');
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chat-history.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSendMessage = async (message) => {
    if (!message.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      text: message,
      sender: 'user',
      timestamp: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Simulate AI response with more human-like responses
      setTimeout(() => {
        const responses = [
          `I understand you're asking about "${message}". That's an interesting point!`,
          `Thanks for your message: "${message}". I'm here to help with any questions you have.`,
          `I've received your query about "${message}". How else can I assist you?`,
          `Interesting! You mentioned "${message}". Tell me more about what you're looking for.`,
          `I appreciate your input regarding "${message}". Is there anything specific you'd like to know?`,
          `I see you're interested in "${message}". I can provide more information on that topic.`,
          `Your message about "${message}" is noted. What else would you like to discuss?`,
          `Thanks for sharing your thoughts on "${message}". I'm here to engage in meaningful conversation.`
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const aiMessage = {
          id: Date.now() + 1,
          text: randomResponse,
          sender: 'ai',
          timestamp: new Date().toISOString()
        };
        setMessages(prev => [...prev, aiMessage]);
        setIsLoading(false);
      }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
    } catch (error) {
      console.error('Error sending message:', error);
      setIsLoading(false);
    }
  };

  // Add typing effect for messages
  const applyTypingEffect = () => {
    setIsTypingEffect(true);
    setTimeout(() => setIsTypingEffect(false), 1000);
  };

  return (
    <div className="app">
      <div className="app-container">
        <div className="three-container">
          <ThreeDAnimation />
        </div>
        <ChatInterface 
          messages={messages} 
          inputValue={inputValue}
          setInputValue={setInputValue}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          messagesEndRef={messagesEndRef}
          isTypingEffect={isTypingEffect}
          applyTypingEffect={applyTypingEffect}
        />
        <div className="app-controls">
          <button className="control-button" onClick={clearChatHistory} title="Clear chat history">
            🗑️
          </button>
          <button className="control-button" onClick={exportChat} title="Export chat">
            📤
          </button>
          <button className="control-button" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;