class SuperTicTacToe {
    constructor() {
        this.setupElements();
        this.setupEventListeners();
        this.loadTheme();
    }

    setupElements() {
        this.superBoard = document.getElementById('superBoard');
        this.setupScreen = document.getElementById('setupScreen');
        this.gameScreen = document.getElementById('gameScreen');
        this.currentPlayerDisplay = document.getElementById('currentPlayer');
        this.winOverlay = document.getElementById('winOverlay');
        this.themeToggle = document.getElementById('themeToggle');
    }

    loadTheme() {
        const theme = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', theme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }

    initializeGame(player1Name, player2Name) {
        this.currentPlayer = 'X';
        this.player1Name = player1Name || 'Player X';
        this.player2Name = player2Name || 'Player O';
        this.gameState = this.initializeGameState();
        this.activeMainCell = null;
        this.setupBoard();
        this.updateDisplay();
    }

    initializeGameState() {
        return Array(9).fill().map(() => ({
            subBoard: Array(9).fill(''),
            winner: null,
        }));
    }

    setupBoard() {
        this.superBoard.innerHTML = '';
        for (let i = 0; i < 9; i++) {
            const mainCell = document.createElement('div');
            mainCell.className = 'main-cell';
            mainCell.dataset.index = i;

            for (let j = 0; j < 9; j++) {
                const subCell = document.createElement('div');
                subCell.className = 'sub-cell';
                subCell.dataset.index = j;
                mainCell.appendChild(subCell);
            }

            this.superBoard.appendChild(mainCell);
        }

        this.superBoard.addEventListener('click', (e) => {
            const subCell = e.target.closest('.sub-cell');
            const mainCell = e.target.closest('.main-cell');
            
            if (!subCell || !mainCell) return;
            
            const mainIndex = parseInt(mainCell.dataset.index);
            const subIndex = parseInt(subCell.dataset.index);
            
            this.makeMove(mainIndex, subIndex);
        });
    }

    makeMove(mainIndex, subIndex) {
        if (!this.isValidMove(mainIndex, subIndex)) return;

        const mainCell = this.superBoard.children[mainIndex];
        const subCell = mainCell.children[subIndex];
        
        this.gameState[mainIndex].subBoard[subIndex] = this.currentPlayer;
        
        const span = document.createElement('span');
        span.textContent = this.currentPlayer;
        subCell.innerHTML = '';
        subCell.appendChild(span);

        if (this.checkWin(this.gameState[mainIndex].subBoard)) {
            this.gameState[mainIndex].winner = this.currentPlayer;
            this.convertMainCell(mainCell);
            
            if (this.checkGameWin()) {
                const winner = this.currentPlayer === 'X' ? this.player1Name : this.player2Name;
                this.endGame(`${winner} Wins!`);
                return;
            }
        }

        this.activeMainCell = this.gameState[subIndex].winner ? null : subIndex;
        this.updateBoardState();
        this.switchPlayer();
    }

    convertMainCell(mainCell) {
        mainCell.innerHTML = '';
        mainCell.classList.add(`won-${this.currentPlayer.toLowerCase()}`);
        mainCell.textContent = this.currentPlayer;
    }

    updateBoardState() {
        const mainCells = this.superBoard.children;
        for (let i = 0; i < mainCells.length; i++) {
            mainCells[i].classList.remove('playable', 'disabled');
        }

        if (this.activeMainCell === null) {
            for (let i = 0; i < mainCells.length; i++) {
                if (!this.gameState[i].winner) {
                    mainCells[i].classList.add('playable');
                }
            }
        } else {
            if (!this.gameState[this.activeMainCell].winner) {
                mainCells[this.activeMainCell].classList.add('playable');
            } else {
                for (let i = 0; i < mainCells.length; i++) {
                    if (!this.gameState[i].winner) {
                        mainCells[i].classList.add('playable');
                    }
                }
            }
        }
    }

    isValidMove(mainIndex, subIndex) {
        if (this.activeMainCell !== null && this.activeMainCell !== mainIndex) return false;
        if (this.gameState[mainIndex].winner) return false;
        if (this.gameState[mainIndex].subBoard[subIndex]) return false;
        return true;
    }

    checkWin(board) {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];

        return lines.some(line => 
            board[line[0]] &&
            board[line[0]] === board[line[1]] &&
            board[line[0]] === board[line[2]]
        );
    }

    checkGameWin() {
        const winners = this.gameState.map(cell => cell.winner);
        return this.checkWin(winners);
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
        this.updateDisplay();
    }

    updateDisplay() {
        const currentPlayerName = this.currentPlayer === 'X' ? this.player1Name : this.player2Name;
        this.currentPlayerDisplay.textContent = `Current Player: ${currentPlayerName} (${this.currentPlayer})`;
    }

    setupEventListeners() {
        document.getElementById('startGameBtn').addEventListener('click', () => {
            const player1Name = document.getElementById('player1Name').value || 'Player X';
            const player2Name = document.getElementById('player2Name').value || 'Player O';
            this.setupScreen.style.display = 'none';
            this.gameScreen.style.display = 'block';
            this.initializeGame(player1Name, player2Name);
        });

        document.getElementById('restartBtn').addEventListener('click', () => {
            this.setupScreen.style.display = 'block';
            this.gameScreen.style.display = 'none';
            this.winOverlay.style.display = 'none';
        });

        document.getElementById('playAgainBtn').addEventListener('click', () => {
            this.setupScreen.style.display = 'block';
            this.gameScreen.style.display = 'none';
            this.winOverlay.style.display = 'none';
        });

        this.themeToggle.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    endGame(message) {
        this.winOverlay.style.display = 'flex';
        this.winOverlay.querySelector('.win-message').textContent = message;
    }

    resetGame() {
        this.initializeTimers();
        // ... rest of reset logic ...
    }
}

// Initialize the game
document.addEventListener('DOMContentLoaded', () => {
    new SuperTicTacToe();
}); 