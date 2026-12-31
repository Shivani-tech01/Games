
// Select HTML elements
const holes = document.querySelectorAll(".hole");

const scoreDisplay = document.querySelector("#score");

const timeDisplay = document.querySelector("#time");

const startBtn = document.querySelector("#start-btn");

const message = document.querySelector("#message");


// Game variables
let score = 0;

let timeLeft = 30;

let currentMole = -1;

let gameActive = false;

let moleInterval = null;

let timerInterval = null;


// Function to show mole randomly
function showMole() {

    // Remove the previous mole
    holes.forEach(hole => {

        hole.textContent = "";

        hole.classList.remove("mole");

    });

    // Generate random hole index between 0 and 8
    let randomIndex = Math.floor(Math.random() * holes.length);

    // Avoid selecting the same hole twice in a row
    if (randomIndex === currentMole) {

        randomIndex = (randomIndex + 1) % holes.length;

    }

    currentMole = randomIndex;

    // Display mole
    holes[randomIndex].textContent = "🐹";

    holes[randomIndex].classList.add("mole");

}


// Function to start the game
function startGame() {

    // Prevent multiple games running together
    if (gameActive) return;

    // Reset game values
    score = 0;

    timeLeft = 30;

    gameActive = true;

    scoreDisplay.textContent = score;

    timeDisplay.textContent = timeLeft;

    message.textContent = "Catch the mole!";

    startBtn.textContent = "Game Running...";

    startBtn.disabled = true;

    // Show first mole immediately
    showMole();

    // Change mole every 800 milliseconds
    moleInterval = setInterval(showMole, 800);

    // Countdown timer
    timerInterval = setInterval(() => {

        timeLeft--;

        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {

            endGame();

        }

    }, 1000);

}


// Add click event to every hole
holes.forEach((hole, index) => {

    hole.addEventListener("click", () => {

        // Ignore clicks if game is not running
        if (!gameActive) return;

        // Check if clicked hole contains the mole
        if (index === currentMole) {

            score++;

            scoreDisplay.textContent = score;

            // Remove mole after successful click
            hole.textContent = "";

            hole.classList.remove("mole");

            currentMole = -1;

        }

    });

});


// Function to end game
function endGame() {

    gameActive = false;

    clearInterval(moleInterval);

    clearInterval(timerInterval);

    // Remove all moles
    holes.forEach(hole => {

        hole.textContent = "";

        hole.classList.remove("mole");

    });

    currentMole = -1;

    message.textContent = `⏰ Game Over! Your final score is ${score}.`;

    startBtn.textContent = "Play Again";

    startBtn.disabled = false;

}


// Start button event
startBtn.addEventListener("click", startGame);
