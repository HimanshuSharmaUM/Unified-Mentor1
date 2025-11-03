# Tic-Tac-Toe Game

A modern, responsive Tic-Tac-Toe game with both Player vs Player and Player vs Computer modes, built with HTML, CSS, and JavaScript.

## Features

- **Two Game Modes**: 
  - Player vs Player: Classic two-player gameplay
  - Player vs Computer: Challenge an AI opponent
- **Three Difficulty Levels**: Easy, Medium, and Hard AI opponents
- **Dark/Light Mode**: Toggle between dark and light themes with automatic system preference detection
- **Intelligent AI**: Computer uses strategic algorithms including win/block detection
- **Responsive Design**: Works on desktop, tablet, and mobile devices
  - Optimized for screens from 320px to 1920px+
  - Special landscape mode support for mobile devices
  - Touch-friendly buttons and interface
  - Automatic layout adjustments
- **Visual Feedback**: Smooth animations, hover effects, and thinking indicators
- **Win Detection**: Automatic detection of wins and ties
- **Accessibility**: Keyboard support for navigation
- **Modern UI**: Beautiful gradient backgrounds and animations
- **Theme Persistence**: Remembers your theme preference across sessions

## How to Play

1. Open `index.html` in your web browser
2. Choose your game mode:
   - **Player vs Player**: Take turns with a friend
   - **Player vs Computer**: Select difficulty level (Easy/Medium/Hard)
4. Click the theme toggle button (🌙/☀️) in the top-right corner to switch between light and dark modes
5. Player X always goes first
6. Click on any empty cell to make your move
7. Get three in a row (horizontally, vertically, or diagonally) to win
8. Use "Reset Game" to start over or "Change Mode" to switch game modes

## Game Modes

### Player vs Player
- Classic two-player mode
- Players alternate between X and O
- Perfect for playing with friends

### Player vs Computer
- **Easy**: Computer makes random moves
- **Medium**: Computer plays strategically 50% of the time
- **Hard**: Computer uses advanced strategy (win/block detection, corner preference)

## Keyboard Controls

- **1-9**: Select cells using number keys (1 = top-left, 9 = bottom-right)
- **R**: Reset the current game
- **M**: Return to mode selection
- **T**: Toggle between light and dark themes

## File Structure

```
Tick Tac Toe/
├── index.html      # Main HTML structure with mode selection
├── style.css       # CSS styling and responsive design
├── script.js       # JavaScript game logic and AI
└── README.md       # This file
```

## Technical Features

### HTML Structure
- Semantic HTML5 structure
- Game mode selection interface
- Difficulty selection for computer mode
- 3x3 grid layout using CSS Grid
- Accessible form elements

### CSS Styling
- CSS Grid for game board layout
- Flexbox for responsive centering and mode selection
- CSS animations and transitions
- Mobile-first responsive design with 5 breakpoints:
  - Small phones (320px - 375px)
  - Mobile devices (376px - 480px)
  - Tablets (481px - 768px)
  - Medium screens (769px - 1024px)
  - Large desktops (1025px+)
- Landscape orientation optimizations
- Touch-optimized buttons and interactions
- Modern gradient backgrounds
- Computer thinking animation indicators

### JavaScript Functionality
- Object-oriented game state management
- Win condition checking (8 possible winning combinations)
- AI opponent with multiple difficulty levels
- Strategic move algorithms (minimax-inspired for hard mode)
- Dark/light theme system with CSS variables
- Theme persistence using localStorage
- System preference detection for automatic theme selection
- Input validation and error prevention
- Event handling for user interactions
- Mode switching functionality
- Keyboard accessibility support

## AI Strategy

### Easy Mode
- Makes completely random moves
- Good for beginners or casual play

### Medium Mode
- 50% strategic play, 50% random moves
- Provides moderate challenge

### Hard Mode
- Always tries to win if possible
- Blocks player winning moves
- Prefers center and corner positions
- Uses strategic positioning

## Browser Compatibility

- Chrome (latest) - Desktop & Mobile
- Firefox (latest) - Desktop & Mobile
- Safari (latest) - Desktop & Mobile
- Edge (latest) - Desktop & Mobile

## Device Support

- **Desktop**: Full-featured experience with hover effects
- **Tablets**: Optimized touch interface with appropriate sizing
- **Mobile Phones**: Compact layout with large touch targets
- **Landscape Mode**: Special optimizations for horizontal orientation

## Quick Start

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Select your preferred game mode
4. Start playing!

## Development

The game is built with vanilla JavaScript (no frameworks required) and uses modern CSS features for styling. All code is well-commented and modular for easy understanding and modification.

### Game Logic Overview

- **Game State Management**: Tracks current player, board state, game mode, and AI state
- **Theme System**: Dynamic light/dark mode with automatic system preference detection
- **Mode Selection**: Dynamic UI for choosing between PvP and PvC modes
- **Win Detection**: Checks all 8 possible winning combinations
- **Player Management**: Alternates between X and O players with mode-specific messaging
- **AI Logic**: Multiple difficulty levels with different strategic approaches
- **Input Validation**: Prevents invalid moves and handles computer turn blocking
- **Persistence**: Saves theme preferences across browser sessions

## Customization

You can easily customize the game by modifying:

- **Colors**: Update CSS custom properties in `style.css`
- **Animations**: Modify keyframe animations and transitions
- **AI Difficulty**: Adjust AI algorithms in the computer move functions
- **Game Rules**: Extend the JavaScript logic for different game variants
- **Responsive Breakpoints**: Adjust media queries for different screen sizes

## Future Enhancements

Potential improvements could include:
- Score tracking across multiple games
- Multiplayer online mode
- Additional AI personalities
- Tournament bracket mode
- Sound effects and music

Enjoy playing Tic-Tac-Toe! 🎮