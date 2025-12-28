import React from 'react';

// Simplified 3D animation using CSS animations to simulate a 3D AI assistant
const ThreeDAnimation = () => {
  return (
    <div className="ai-scene">
      {/* Animated background */}
      <div className="background-animation"></div>
      
      {/* AI Assistant character with 3D-like appearance */}
      <div className="ai-character">
        {/* Body */}
        <div className="ai-body">
          <div className="ai-head">
            {/* Eyes */}
            <div className="ai-eye ai-eye-left"></div>
            <div className="ai-eye ai-eye-right"></div>
            
            {/* Pulsing light effect */}
            <div className="ai-light-pulse"></div>
          </div>
          
          {/* Body with gradient for 3D effect */}
          <div className="ai-body-main"></div>
        </div>
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle"
            style={{
              '--delay': `${i * 0.2}s`,
              '--size': `${Math.random() * 6 + 2}px`,
              '--duration': `${Math.random() * 3 + 2}s`,
              '--distance': `${Math.random() * 100 + 50}px`
            }}
          ></div>
        ))}
      </div>
      
      {/* Welcome text */}
      <div className="welcome-text">
        <h2>AI Assistant</h2>
        <p>Ask me anything, I'm here to help!</p>
      </div>
    </div>
  );
};

export default ThreeDAnimation;