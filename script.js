// Game state variables
const board = Array(9).fill(null); // 9 cells, null means empty
let currentPlayer = 'X';
let gameActive = true;

const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const currentPlayerSpan = document.getElementById('current-player');
const resetBtn = document.getElementById('reset-btn');

// Winning combinations (indices)
const winningConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Update status message
function updateStatus(message) {
  statusDisplay.textContent = message;
}

// Handle cell click
function handleCellClick(e) {
  const cell = e.target;
  const index = parseInt(cell.getAttribute('data-index'));

  if (!gameActive || board[index] !== null) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add('disabled');
  cell.classList.add(currentPlayer.toLowerCase()); // add 'x' or 'o' class for color

  if (checkWin()) {
    updateStatus(`Player ${currentPlayer} wins!`);
    gameActive = false;
    highlightWinningCells();
    return;
  }

  if (checkTie()) {
    updateStatus(`It's a tie!`);
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  currentPlayerSpan.textContent = currentPlayer;
  updateStatus(`Current turn: Player ${currentPlayer}`);
}

let winningIndices = [];

function checkWin() {
  for (const condition of winningConditions) {
    const [a, b, c] = condition;
    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winningIndices = condition;
      return true;
    }
  }
  return false;
}

function checkTie() {
  return board.every(cell => cell !== null);
}

function highlightWinningCells() {
  winningIndices.forEach(i => {
    cells[i].classList.add('winning');
  });
}

function resetGame() {
  for (let i = 0; i < board.length; i++) {
    board[i] = null;
  }
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('disabled', 'x', 'o', 'winning');
  });
  currentPlayer = 'X';
  gameActive = true;
  currentPlayerSpan.textContent = currentPlayer;
  updateStatus(`Current turn: Player ${currentPlayer}`);
}

// Event listeners
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);

// Initial status
updateStatus(`Current turn: Player ${currentPlayer}`);
