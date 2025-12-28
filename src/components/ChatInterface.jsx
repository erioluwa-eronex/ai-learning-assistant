import React, { useState, useEffect } from 'react';

const ChatInterface = ({ 
  messages, 
  inputValue, 
  setInputValue, 
  onSendMessage, 
  isLoading, 
  messagesEndRef,
  isTypingEffect,
  applyTypingEffect
}) => {
  const [isListening, setIsListening] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage(inputValue);
    }
  };

  // Voice recognition functionality
  const startVoiceRecognition = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition not supported in your browser');
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceText('');
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          setInputValue(prev => prev + transcript);
        } else {
          interimTranscript += transcript;
        }
      }
      setVoiceText(interimTranscript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  // Emoji picker functionality
  const emojis = ['😀', '😂', '😍', '🤔', '😎', '👍', '👎', '❤️', '🔥', '💯'];

  const addEmoji = (emoji) => {
    setInputValue(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Search functionality
  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      setFilteredMessages([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const term = searchTerm.toLowerCase();
    const results = messages.filter(message => 
      message.text.toLowerCase().includes(term)
    );
    setFilteredMessages(results);
  };

  const clearSearch = () => {
    setSearchTerm('');
    setFilteredMessages([]);
    setIsSearching(false);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <div className="header-content">
          <h2>AI Assistant</h2>
          <div className="header-actions">
            <button 
              className={`feature-button ${isListening ? 'active' : ''}`}
              onClick={startVoiceRecognition}
              title={isListening ? 'Recording...' : 'Voice input'}
            >
              {isListening ? '●' : '🎤'}
            </button>
            <button 
              className="feature-button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              title="Emoji picker"
            >
              😊
            </button>
            <button 
              className="feature-button"
              onClick={applyTypingEffect}
              title="Apply typing effect"
            >
              ✨
            </button>
            <button 
              className="feature-button"
              onClick={() => {
                setShowSearch(!showSearch);
                if (showSearch) clearSearch();
              }}
              title={showSearch ? 'Close search' : 'Search messages'}
            >
              {showSearch ? '✕' : '🔍'}
            </button>
          </div>
        </div>
      </div>
      
      <div className="chat-messages">
        {showSearch && (
          <div className="search-container">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                className="search-input"
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="search-button">🔍</button>
              <button type="button" className="clear-search-button" onClick={clearSearch}>✕</button>
            </form>
            {isSearching && filteredMessages.length === 0 && searchTerm && (
              <div className="no-results">No results found for "{searchTerm}"</div>
            )}
          </div>
        )}
        {(isSearching && filteredMessages.length > 0) ? 
          filteredMessages.map((message) => (
            <div key={message.id} className={`message ${message.sender} ${isTypingEffect ? 'typing-effect' : ''}`}>
              <div className="message-content">
                {message.text}
              </div>
              <div className="message-actions">
                <button 
                  className="copy-button" 
                  onClick={() => navigator.clipboard.writeText(message.text)}
                  title="Copy message"
                >
                  📋
                </button>
              </div>
              <div className="message-timestamp">
                {new Date(message.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
          :
          messages.map((message) => (
            <div key={message.id} className={`message ${message.sender} ${isTypingEffect ? 'typing-effect' : ''}`}>
              <div className="message-content">
                {message.text}
              </div>
              <div className="message-actions">
                <button 
                  className="copy-button" 
                  onClick={() => navigator.clipboard.writeText(message.text)}
                  title="Copy message"
                >
                  📋
                </button>
              </div>
              <div className="message-timestamp">
                {new Date(message.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          ))
        }
        {isLoading && (
          <div className="typing-indicator">
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <span className="typing-text">AI is thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      {showEmojiPicker && (
        <div className="emoji-picker">
          {emojis.map((emoji, index) => (
            <button 
              key={index} 
              className="emoji-button" 
              onClick={() => addEmoji(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
      
      <div className="chat-input-area">
        <div className="input-wrapper">
          <input
            type="text"
            className="chat-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={isLoading}
          />
          <button
            className="voice-input-button"
            onClick={startVoiceRecognition}
            title={isListening ? 'Recording...' : 'Voice input'}
          >
            {isListening ? '●' : '🎤'}
          </button>
        </div>
        <button
          className="send-button"
          onClick={() => onSendMessage(inputValue)}
          disabled={isLoading || !inputValue.trim()}
        >
          Send
        </button>
      </div>
      
      {voiceText && (
        <div className="voice-indicator">
          <span className="voice-text">Listening: {voiceText}</span>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;