const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const turnText = document.getElementById('turn');
const scoreboard = document.getElementById('scoreboard');

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

let mode = "pvp";

let playerX = "Player X";
let playerO = "Player O";

let scoreX = 0;
let scoreO = 0;

// page load pe inputs hide
document.getElementById("playerInputs").style.display = "none";

// set mode
function setMode(selectedMode) {
    mode = selectedMode;

    if (mode === "pvp") {
        document.getElementById("playerInputs").style.display = "block";

        playerX = document.getElementById("playerX").value || "Player X";
        playerO = document.getElementById("playerO").value || "Player O";
    } 
    else {
        document.getElementById("playerInputs").style.display = "none";

        playerX = "Player";
        playerO = "Computer";
    }

    resetBoard();
    updateTurn();
    updateScore();
}

// click event
cells.forEach(cell => cell.addEventListener("click", handleClick));

function handleClick() {
    const index = this.dataset.index;

    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();

    // 🤖 AI move only when it's computer turn
    if (mode === "ai" && currentPlayer === "O" && gameActive) {
        setTimeout(computerMove, 500);
    }
}

// computer move
function computerMove() {
    let emptyCells = board
        .map((val, i) => val === "" ? i : null)
        .filter(v => v !== null);

    if (emptyCells.length === 0) return;

    let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

    board[randomIndex] = "O";
    cells[randomIndex].textContent = "O";

    checkWinner();
}

// check winner
function checkWinner() {
    let won = false;

    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    winPatterns.forEach(pattern => {
        const [a, b, c] = pattern;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            won = true;

            cells[a].style.background = "#4CAF50";
            cells[b].style.background = "#4CAF50";
            cells[c].style.background = "#4CAF50";
        }
    });

    if (won) {
        let winnerName = currentPlayer === "X" ? playerX : playerO;

        statusText.textContent = `🎉 ${winnerName} Wins!`;

        if (currentPlayer === "X") scoreX++;
        else scoreO++;

        updateScore();

        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "😐 Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
}

// update turn
function updateTurn() {
    let name = currentPlayer === "X" ? playerX : playerO;
    turnText.textContent = `👉 ${name}'s Turn (${currentPlayer})`;
}

// update scoreboard
function updateScore() {
    scoreboard.textContent = `${playerX} (X): ${scoreX} | ${playerO} (O): ${scoreO}`;
}

// reset board (NEW)
function resetBoard() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";

    statusText.textContent = "";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.style.background = "";
    });
}

// restart
function restartGame() {
    resetBoard();
    updateTurn();
}