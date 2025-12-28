# AI Chatbot with 3D Animation

This project creates an AI chatbot interface with a 3D animated assistant character similar to Loran, combined with a ChatGPT-like chat interface.

## Features

- **3D Animated AI Assistant**: A visually appealing animated character using CSS animations to simulate 3D effects
- **ChatGPT-like Interface**: Clean, modern chat interface with message history
- **Responsive Design**: Works well on both desktop and mobile devices
- **Interactive Elements**: Realistic chat experience with typing indicators

## Components

1. **3D Animation Component**:
   - Animated AI character with floating motion
   - Pulsing light effects
   - Floating particles around the character
   - Animated background with gradient effects

2. **Chat Interface**:
   - Message history display
   - User input field with send button
   - Different styling for user and AI messages
   - Auto-scrolling to latest message
   - Typing indicator when AI is "thinking"

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── ChatInterface.jsx
│   └── ThreeDAnimation.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Implementation Details

The 3D animation is implemented using CSS animations and transforms to create a visually appealing effect without requiring heavy 3D libraries. The AI character features:
- Gentle floating animation
- Pulsing light effects
- Rotating background elements
- Floating particle effects

The chat interface follows ChatGPT's design principles with:
- Clean message bubbles
- Different colors for user and AI messages
- Smooth animations
- Responsive layout

## Note

In a production environment, you would connect this to an actual AI API (like OpenAI) to provide real responses. The current implementation includes simulated responses for demonstration purposes.

To connect to a real AI API, you would replace the simulated response in `App.jsx` with an actual API call to your preferred AI service.
