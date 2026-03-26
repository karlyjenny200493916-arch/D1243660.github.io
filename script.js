const BOARD_SIZE = 15;
let board = [];
let currentPlayer = 1; // 1: 黑子, 2: 白子
let gameOver = false;

const boardElement = document.getElementById('board');
const currentPlayerText = document.getElementById('current-player');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    // 遊戲狀態重置
    board = [];
    currentPlayer = 1;
    gameOver = false;
    boardElement.innerHTML = '';
    
    updateStatusText();

    // 建立 15x15 棋盤與 DOM
    for (let row = 0; row < BOARD_SIZE; row++) {
        board[row] = [];
        for (let col = 0; col < BOARD_SIZE; col++) {
            board[row][col] = 0;
            
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = row;
            cell.dataset.col = col;
            
            cell.addEventListener('click', () => handleCellClick(row, col));
            
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(row, col) {
    if (gameOver || board[row][col] !== 0) return;

    // 落子記錄
    board[row][col] = currentPlayer;
    const cellElement = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
    
    // 渲染棋子
    const piece = document.createElement('div');
    piece.classList.add('piece');
    piece.classList.add(currentPlayer === 1 ? 'black' : 'white');
    cellElement.appendChild(piece);

    // 判斷勝負
    if (checkWin(row, col, currentPlayer)) {
        gameOver = true;
        showWinMessage(currentPlayer);
        return;
    }

    // 切換玩家
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateStatusText();
}

function updateStatusText() {
    currentPlayerText.className = '';
    if (currentPlayer === 1) {
        currentPlayerText.textContent = "黑子 (先手)";
        currentPlayerText.classList.add('player-black-text');
    } else {
        currentPlayerText.textContent = "白子";
        currentPlayerText.classList.add('player-white-text');
    }
}

function showWinMessage(winner) {
    const winnerName = winner === 1 ? "黑子" : "白子";
    currentPlayerText.textContent = `🎉 遊戲結束！${winnerName} 獲得勝利！ 🎉`;
    currentPlayerText.className = 'win-text';
}

function checkWin(row, col, player) {
    // 四個方向檢查：水平、垂直、右斜(\)、左斜(/)
    const directions = [
        [0, 1],  // 水平
        [1, 0],  // 垂直
        [1, 1],  // 右斜 (\)
        [1, -1]  // 左斜 (/)
    ];

    for (const [dx, dy] of directions) {
        let count = 1;
        
        // 正向檢查
        let r = row + dx;
        let c = col + dy;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
            r += dx;
            c += dy;
        }

        // 反向檢查
        r = row - dx;
        c = col - dy;
        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE && board[r][c] === player) {
            count++;
            r -= dx;
            c -= dy;
        }

        if (count >= 5) {
            return true;
        }
    }

    return false;
}

// 事件綁定
restartBtn.addEventListener('click', initGame);

// 頁面載入時初始化遊戲
initGame();
