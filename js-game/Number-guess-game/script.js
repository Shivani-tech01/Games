
// Select HTML elements
const guessInput = document.querySelector("#guess-input");
const guessBtn = document.querySelector("#guess-btn");
const message = document.querySelector("#message");
const attemptsDisplay = document.querySelector("#attempts");
const restartBtn = document.querySelector("#restart-btn");

// Generate a random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;

// Store the number of attempts
let attempts = 0;

// Check whether the game is finished
let gameOver = false;


// Function to check the player's guess
function checkGuess() {

    // Get the value entered by the player
    const userGuess = Number(guessInput.value);

    // Validate the input
    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(userGuess) ||
        userGuess < 1 ||
        userGuess > 100
    ) {
        message.textContent = "Please enter a valid number between 1 and 100!";
        return;
    }

    // Stop checking after winning
    if (gameOver) {
        return;
    }

    // Increase attempts
    attempts++;

    attemptsDisplay.textContent = attempts;

    // Compare the guess with the random number
    if (userGuess === randomNumber) {

        message.textContent = "🎉 Congratulations! You guessed correctly!";

        message.style.color = "#2ecc71";

        gameOver = true;

    } else if (userGuess > randomNumber) {

        message.textContent = "📉 Too high! Try a lower number.";

        message.style.color = "#f1c40f";

    } else {

        message.textContent = "📈 Too low! Try a higher number.";

        message.style.color = "#f1c40f";
    }

    // Clear the input after each guess
    guessInput.value = "";

    guessInput.focus();
}


// Guess button event
guessBtn.addEventListener("click", checkGuess);


// Allow Enter key to submit the guess
guessInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkGuess();
    }

});


// Restart game function
function restartGame() {

    randomNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    gameOver = false;

    attemptsDisplay.textContent = "0";

    message.textContent = "Start guessing!";

    message.style.color = "white";

    guessInput.value = "";

    guessInput.focus();
}


// Restart button event
restartBtn.addEventListener("click", restartGame);
