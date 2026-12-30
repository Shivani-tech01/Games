
const cells = document.querySelectorAll(".cell");

const statusText = document.querySelector("#status");

const restartBtn = document.querySelector("#restart-btn");

let currentPlayer = "X";

let gameActive = true;

// All possible winning combinations
const winningPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


// Handle cell click
cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        // Prevent clicking filled cells
        if (cell.textContent !== "" || !gameActive) {
            return;
        }

        // Place player's symbol
        cell.textContent = currentPlayer;

        checkWinner();

    });

});


// Check winner
function checkWinner() {

    let winnerFound = false;

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;

        if (
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ) {

            winnerFound = true;
            break;

        }

    }


    if (winnerFound) {

        statusText.textContent =
            `Player ${currentPlayer} Wins! 🎉`;

        gameActive = false;

        return;

    }


    // Check for draw
    const isDraw = [...cells].every((cell) => {

        return cell.textContent !== "";

    });


    if (isDraw) {

        statusText.textContent = "It's a Draw! 🤝";

        gameActive = false;

        return;

    }


    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

}


// Restart game
restartBtn.addEventListener("click", () => {

    cells.forEach((cell) => {

        cell.textContent = "";

    });

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent = "Player X's Turn";

});
