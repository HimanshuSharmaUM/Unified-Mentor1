/**
 * Tic-Tac-Toe Game JavaScript
 * Implements game logic, user interaction, AI opponent, and win detection
 */

// Game state variables
let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let gameMode = 'pvp'; // 'pvp' or 'pvc' (Player vs Player or Player vs Computer)
let difficulty = 'medium'; // 'easy', 'medium', 'hard'
let isComputerTurn = false;

// DOM elements
const cells = document.querySelectorAll('.cell');
const gameMessage = document.getElementById('game-message');
const resetButton = document.getElementById('resetBtn');
const modeSwitchButton = document.getElementById('modeSwitchBtn');
const gameBoardElement = document.getElementById('gameBoard');
const gameModeSelection = document.getElementById('gameModeSelection');
const gameArea = document.getElementById('gameArea');
const difficultySelection = document.getElementById('difficultySelection');
const instructionText = document.getElementById('instructionText');
const themeToggle = document.getElementById('themeToggle');

// Mode and difficulty buttons
const pvpBtn = document.getElementById('pvpBtn');
const pvcBtn = document.getElementById('pvcBtn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');

// Winning combinations (rows, columns, diagonals)
const winningCombinations = [
    // Rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // Columns
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // Diagonals
    [0, 4, 8],
    [2, 4, 6]
];

/**
 * Initialize the game
 * Sets up event listeners and initial game state
 */
function initializeGame() {
    // Initialize theme
    initializeTheme();
    
    // Theme toggle event listener
    themeToggle.addEventListener('click', toggleTheme);
    
    // Mode selection event listeners
    pvpBtn.addEventListener('click', () => selectGameMode('pvp'));
    pvcBtn.addEventListener('click', () => selectGameMode('pvc'));
    
    // Difficulty selection event listeners
    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', () => selectDifficulty(btn.dataset.difficulty));
    });
    
    // Game controls event listeners
    resetButton.addEventListener('click', resetGame);
    modeSwitchButton.addEventListener('click', showModeSelection);
    
    // Add click event listeners to all cells
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });
    
    // Show mode selection initially
    showModeSelection();
}

/**
 * Initialize theme based on user preference or system preference
 */
function initializeTheme() {
    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('tic-tac-toe-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(theme);
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('tic-tac-toe-theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    
    // Save theme preference
    localStorage.setItem('tic-tac-toe-theme', newTheme);
}

/**
 * Set the theme
 * @param {string} theme - 'light' or 'dark'
 */
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update toggle button icon
    const toggleIcon = themeToggle.querySelector('.toggle-icon');
    if (theme === 'dark') {
        toggleIcon.textContent = '☀️';
        themeToggle.setAttribute('aria-label', 'Switch to light mode');
    } else {
        toggleIcon.textContent = '🌙';
        themeToggle.setAttribute('aria-label', 'Switch to dark mode');
    }
    
    // Add theme transition class for smooth switching
    document.body.classList.add('theme-transition');
    setTimeout(() => {
        document.body.classList.remove('theme-transition');
    }, 300);
}

/**
 * Get current theme
 * @returns {string} - Current theme ('light' or 'dark')
 */
function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light';
}

/**
 * Select game mode
 * @param {string} mode - 'pvp' or 'pvc'
 */
function selectGameMode(mode) {
    gameMode = mode;
    
    // Update button states
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('selected'));
    document.getElementById(mode === 'pvp' ? 'pvpBtn' : 'pvcBtn').classList.add('selected');
    
    if (mode === 'pvc') {
        // Show difficulty selection for computer mode
        difficultySelection.style.display = 'block';
        if (!difficulty) {
            return; // Wait for difficulty selection
        }
    } else {
        // Hide difficulty selection for PvP mode
        difficultySelection.style.display = 'none';
        startGame();
    }
}

/**
 * Select difficulty level
 * @param {string} level - 'easy', 'medium', 'hard'
 */
function selectDifficulty(level) {
    difficulty = level;
    
    // Update button states
    difficultyBtns.forEach(btn => btn.classList.remove('selected'));
    document.querySelector(`[data-difficulty="${level}"]`).classList.add('selected');
    
    // Start game after difficulty selection
    if (gameMode === 'pvc') {
        startGame();
    }
}

/**
 * Start the game
 */
function startGame() {
    // Hide mode selection and show game area
    gameModeSelection.style.display = 'none';
    gameArea.style.display = 'block';
    
    // Reset game state
    resetGameState();
    
    // Update instructions based on game mode
    updateInstructions();
}

/**
 * Show mode selection screen
 */
function showModeSelection() {
    gameModeSelection.style.display = 'block';
    gameArea.style.display = 'none';
    
    // Reset selections
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('selected'));
    difficultyBtns.forEach(btn => btn.classList.remove('selected'));
    difficultySelection.style.display = 'none';
    
    gameMode = '';
    difficulty = '';
}

/**
 * Update instructions based on game mode
 */
function updateInstructions() {
    if (gameMode === 'pvp') {
        instructionText.textContent = 'Click on any empty cell to make your move!';
    } else {
        instructionText.textContent = `Playing against ${difficulty} computer. You are X!`;
    }
}

/**
 * Handle cell click events
 * @param {number} index - Index of the clicked cell
 */
function handleCellClick(index) {
    // Check if game is active, cell is empty, and it's not computer's turn
    if (!gameActive || gameBoard[index] !== '' || isComputerTurn) {
        return;
    }
    
    // Make the move
    makeMove(index);
    
    // Check for game end conditions
    if (checkGameEnd()) {
        return;
    }
    
    // If playing against computer and it's computer's turn
    if (gameMode === 'pvc' && currentPlayer === 'O') {
        setTimeout(() => {
            makeComputerMove();
        }, 500); // Delay for better UX
    }
}

/**
 * Make a move on the board
 * @param {number} index - Index of the cell to mark
 */
function makeMove(index) {
    // Update game board array
    gameBoard[index] = currentPlayer;
    
    // Update visual representation
    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    cell.classList.add('disabled');
    
    // Add animation effect
    cell.style.animation = 'none';
    cell.offsetHeight; // Trigger reflow
    cell.style.animation = 'pulse 0.3s ease-in-out';
}

/**
 * Make computer move based on difficulty
 */
function makeComputerMove() {
    if (!gameActive || currentPlayer !== 'O') return;
    
    isComputerTurn = true;
    updateGameMessage('Computer is thinking...', true);
    
    let moveIndex;
    
    switch (difficulty) {
        case 'easy':
            moveIndex = getRandomMove();
            break;
        case 'medium':
            moveIndex = getMediumMove();
            break;
        case 'hard':
            moveIndex = getHardMove();
            break;
        default:
            moveIndex = getRandomMove();
    }
    
    setTimeout(() => {
        makeMove(moveIndex);
        isComputerTurn = false;
        checkGameEnd();
    }, 1000); // Thinking delay
}

/**
 * Get random available move (Easy difficulty)
 * @returns {number} - Index of the move
 */
function getRandomMove() {
    const availableMoves = getAvailableMoves();
    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
}

/**
 * Get medium difficulty move
 * @returns {number} - Index of the move
 */
function getMediumMove() {
    // 50% chance to play optimally, 50% random
    if (Math.random() < 0.5) {
        return getHardMove();
    } else {
        return getRandomMove();
    }
}

/**
 * Get hard difficulty move using minimax algorithm
 * @returns {number} - Index of the move
 */
function getHardMove() {
    // First, try to win
    let move = findWinningMove('O');
    if (move !== -1) return move;
    
    // Then, try to block player from winning
    move = findWinningMove('X');
    if (move !== -1) return move;
    
    // Take center if available
    if (gameBoard[4] === '') return 4;
    
    // Take corners
    const corners = [0, 2, 6, 8];
    const availableCorners = corners.filter(corner => gameBoard[corner] === '');
    if (availableCorners.length > 0) {
        return availableCorners[Math.floor(Math.random() * availableCorners.length)];
    }
    
    // Take any available move
    return getRandomMove();
}

/**
 * Find winning move for a player
 * @param {string} player - 'X' or 'O'
 * @returns {number} - Index of winning move or -1 if none
 */
function findWinningMove(player) {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        const line = [gameBoard[a], gameBoard[b], gameBoard[c]];
        
        // Check if two positions have the player's symbol and one is empty
        if (line.filter(cell => cell === player).length === 2 && line.filter(cell => cell === '').length === 1) {
            if (gameBoard[a] === '') return a;
            if (gameBoard[b] === '') return b;
            if (gameBoard[c] === '') return c;
        }
    }
    return -1;
}

/**
 * Check if the game has ended (win or tie)
 * @returns {boolean} - True if game ended
 */
function checkGameEnd() {
    // Check for winner
    const winner = checkWinner();
    
    if (winner) {
        gameActive = false;
        const winnerName = gameMode === 'pvc' && winner === 'O' ? 'Computer' : `Player ${winner}`;
        updateGameMessage(`${winnerName} Wins! 🎉`);
        highlightWinningCells(winner);
        gameBoardElement.classList.add('game-over');
        return true;
    }
    
    // Check for tie
    if (checkTie()) {
        gameActive = false;
        updateGameMessage("It's a Tie! 🤝");
        gameBoardElement.classList.add('game-over');
        return true;
    }
    
    // Switch players
    switchPlayer();
    return false;
}

/**
 * Check if there's a winner
 * @returns {string|null} - Returns the winning player or null
 */
function checkWinner() {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        
        // Check if all three positions have the same non-empty value
        if (gameBoard[a] && 
            gameBoard[a] === gameBoard[b] && 
            gameBoard[a] === gameBoard[c]) {
            return gameBoard[a];
        }
    }
    return null;
}

/**
 * Check if the game is a tie
 * @returns {boolean} - Returns true if it's a tie
 */
function checkTie() {
    return gameBoard.every(cell => cell !== '');
}

/**
 * Highlight the winning cells
 * @param {string} winner - The winning player
 */
function highlightWinningCells(winner) {
    for (let combination of winningCombinations) {
        const [a, b, c] = combination;
        
        if (gameBoard[a] === winner && 
            gameBoard[b] === winner && 
            gameBoard[c] === winner) {
            
            // Add winning class to highlight cells
            cells[a].classList.add('winning-cell');
            cells[b].classList.add('winning-cell');
            cells[c].classList.add('winning-cell');
            break;
        }
    }
}

/**
 * Switch to the next player
 */
function switchPlayer() {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    
    if (gameMode === 'pvp') {
        updateGameMessage(`Player ${currentPlayer}'s Turn`);
    } else {
        if (currentPlayer === 'X') {
            updateGameMessage("Your Turn (X)");
        } else {
            updateGameMessage("Computer's Turn (O)");
        }
    }
}

/**
 * Update the game status message
 * @param {string} message - Message to display
 * @param {boolean} showThinking - Show thinking animation
 */
function updateGameMessage(message, showThinking = false) {
    if (showThinking) {
        gameMessage.innerHTML = `
            <span class="computer-thinking">
                ${message}
                <span class="thinking-dots">
                    <span class="thinking-dot"></span>
                    <span class="thinking-dot"></span>
                    <span class="thinking-dot"></span>
                </span>
            </span>
        `;
    } else {
        gameMessage.textContent = message;
    }
    
    // Add visual feedback for different game states
    const statusElement = gameMessage.parentElement;
    statusElement.classList.remove('winner', 'tie');
    
    if (message.includes('Wins')) {
        statusElement.classList.add('winner');
    } else if (message.includes('Tie')) {
        statusElement.classList.add('tie');
    }
}

/**
 * Reset the game to initial state
 */
function resetGame() {
    resetGameState();
    updateInstructions();
}

/**
 * Reset game state variables and board
 */
function resetGameState() {
    // Reset game state variables
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    isComputerTurn = false;
    
    // Clear visual board
    cells.forEach(cell => {
        cell.textContent = '';
        cell.className = 'cell'; // Reset all classes
        cell.style.animation = '';
    });
    
    // Reset game message
    if (gameMode === 'pvp') {
        updateGameMessage(`Player ${currentPlayer}'s Turn`);
    } else {
        updateGameMessage("Your Turn (X)");
    }
    
    // Remove game over styling
    gameBoardElement.classList.remove('game-over');
    
    // Add reset animation
    gameBoardElement.style.animation = 'none';
    gameBoardElement.offsetHeight; // Trigger reflow
    gameBoardElement.style.animation = 'gameOverPulse 0.5s ease-in-out';
}

/**
 * Get available moves
 * @returns {number[]} - Array of available cell indices
 */
function getAvailableMoves() {
    return gameBoard
        .map((cell, index) => cell === '' ? index : null)
        .filter(index => index !== null);
}

/**
 * Check if a move is valid
 * @param {number} index - Index to check
 * @returns {boolean} - Returns true if move is valid
 */
function isValidMove(index) {
    return gameActive && 
           index >= 0 && 
           index < 9 && 
           gameBoard[index] === '' &&
           !isComputerTurn;
}

/**
 * Get current game status for debugging
 * @returns {object} - Current game state
 */
function getGameStatus() {
    return {
        currentPlayer,
        gameBoard: [...gameBoard],
        gameActive,
        gameMode,
        difficulty,
        isComputerTurn,
        winner: checkWinner(),
        isTie: checkTie(),
        theme: getCurrentTheme()
    };
}

// Keyboard support for accessibility
document.addEventListener('keydown', (event) => {
    // Only handle keyboard input when game is active and in game area
    if (!gameActive || gameArea.style.display === 'none') return;
    
    // Handle number keys 1-9 for cell selection
    if (event.key >= '1' && event.key <= '9') {
        const index = parseInt(event.key) - 1;
        if (isValidMove(index)) {
            handleCellClick(index);
        }
    }
    
    // Handle 'R' key for reset
    if (event.key.toLowerCase() === 'r') {
        resetGame();
    }
    
    // Handle 'M' key for mode switch
    if (event.key.toLowerCase() === 'm') {
        showModeSelection();
    }
    
    // Handle 'T' key for theme toggle
    if (event.key.toLowerCase() === 't') {
        toggleTheme();
    }
});

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeGame);

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeGame,
        selectGameMode,
        selectDifficulty,
        handleCellClick,
        makeMove,
        makeComputerMove,
        checkWinner,
        checkTie,
        resetGame,
        getGameStatus,
        isValidMove,
        getAvailableMoves,
        toggleTheme,
        setTheme,
        getCurrentTheme
    };
}