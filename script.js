const startBtn = document.getElementById("startBtn");
const diceBtn = document.getElementById("Dice");
const playAgainBtn = document.getElementById("playAgainBtn");
const status = document.getElementById("status");
const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");

diceBtn.addEventListener("click", rollDice);
startBtn.addEventListener("click", startGame);
playAgainBtn.addEventListener("click", startGame);

// let pos = 1;
let positions = [1, 1]; // starting positions for player 1 and player 2
let currentPlayer = 0; // 0 for player 1, 1 for player 2

const ladders = {
    4: 25,
    13: 46,
    33: 49,
    42: 63,
    50: 69,
    62: 81,
    74: 92,
};

const snakes = {
    99: 41,
    95: 77,
    89: 53,
    66: 45,
    54: 31,
    27: 5,
    43: 18,
    40: 3,
}
function startGame() {
    // reset state
    positions = [1, 1];
    currentPlayer = 0;
    status.innerText = "🎯 Game Started! Player 1's turn.";

    // move players back to square 1
    movePlayer(0, 1);
    movePlayer(1, 1);

    // button visibility
    startBtn.style.display = "none";
    playAgainBtn.style.display = "none";
    diceBtn.style.display = "inline-block";
}

function rollDice() {
    const dice = Math.floor(Math.random() * 6) + 1;
    let pos = positions[currentPlayer];
    status.innerText = `🎲 Player ${currentPlayer + 1} rolled: ${dice}`;

    let newPos = pos + dice;

    if (newPos > 100) {
        status.innerText += `\n Player ${currentPlayer + 1} needs ${100 - pos} to win.`;
        switchTurn();
        return;
    }

    if (ladders[newPos]) {
        newPos = ladders[newPos];
        status.innerText += `\n 🎉 Player ${currentPlayer + 1} climbed a ladder to ${newPos}`;
    }

    if (snakes[newPos]) {
        newPos = snakes[newPos];
        status.innerText += `\n 🐍 Player ${currentPlayer + 1} got bitten and fell to ${newPos}`;
    }
    positions[currentPlayer] = newPos;

    movePlayer(currentPlayer, newPos); //moving current player

    // winning condition 
    if (newPos === 100) {
        status.innerText += `\n 🏆 Player ${currentPlayer + 1} Wins!`;
        // stop game
        diceBtn.style.display = "none";
        playAgainBtn.style.display = "inline-block";
        return;
    }
    switchTurn();
}

function switchTurn() {
    currentPlayer = (currentPlayer + 1) % 2; // alternate 0 ↔ 1
    status.innerText += `\n 👉 Player ${currentPlayer + 1}'s turn`;
}

function movePlayer(player, position) {
    // logic to visually move the player on the board
    const coords = getCoordinates(position);
    const currentPlayer = player === 0 ? player1 : player2;
    currentPlayer.style.left = `${coords.x + cellCenter(player)}px`;
    // currentPlayer.style.top = `${coords.y + cellCenter(player)}px`;
    currentPlayer.style.bottom = `${coords.y + cellCenter(player)}px`;
}

function getCoordinates(position) {
    const boardSize = 600;
    const cell = 600 / 10;

    const row = Math.floor((position - 1) / 10);
    const col = (position - 1) % 10;

    let x;
    if (row % 2 == 0) {
        // left to right
        x = col * cell;
    }
    else {
        x = (9 - col) * cell;
    }
    // const y = boardSize - (row + 1) * cell;
    const y = (row ) * cell;
    return { x, y };
}

function cellCenter(currentPlayer) {
    if (positions[0] === positions[1]) {
        return (600 / 10 - 20) / 2 + (currentPlayer === 0 ? -10 : 10);
    }
    return (600 / 10 - 20) / 2;
}
movePlayer(0, 1);
movePlayer(1, 1);