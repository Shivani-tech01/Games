
// Selecting HTML elements
const cardContainer = document.querySelector("#card-container");
const movesDisplay = document.querySelector("#moves");
const timerDisplay = document.querySelector("#timer");
const matchesDisplay = document.querySelector("#matches");
const restartBtn = document.querySelector("#restart-btn");
const message = document.querySelector("#message");

// Six pairs of emojis
const emojis = [
    "🍎", "🍌", "🍇",
    "🍒", "🍕", "🍔"
];

let cards = [];
let firstCard = null;
let secondCard = null;

let moves = 0;
let matches = 0;
let lockBoard = false;

let seconds = 0;
let timerInterval = null;
let timerStarted = false;


// Shuffle cards using Fisher-Yates algorithm
function shuffleCards(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [array[i], array[randomIndex]] =
        [array[randomIndex], array[i]];
    }

    return array;
}


// Create and display cards
function createCards() {

    cardContainer.innerHTML = "";

    cards = shuffleCards([...emojis, ...emojis]);

    cards.forEach((emoji, index) => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.dataset.value = emoji;

        card.textContent = "?";

        card.addEventListener("click", () => {
            flipCard(card);
        });

        cardContainer.appendChild(card);
    });
}


// Start timer when first card is clicked
function startTimer() {

    if (timerStarted) return;

    timerStarted = true;

    timerInterval = setInterval(() => {

        seconds++;

        let minutes = Math.floor(seconds / 60);
        let remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;

    }, 1000);
}


// Flip the selected card
function flipCard(card) {

    // Ignore clicks if board is locked
    if (lockBoard) return;

    // Ignore already flipped or matched cards
    if (
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.textContent = card.dataset.value;

    card.classList.add("flipped");


    // Store the first selected card
    if (firstCard === null) {

        firstCard = card;

        return;
    }


    // Store the second selected card
    secondCard = card;

    moves++;

    movesDisplay.textContent = moves;


    // Check whether both cards match
    checkMatch();
}


// Check matching cards
function checkMatch() {

    if (firstCard.dataset.value === secondCard.dataset.value) {

        // Both cards match
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        matchesDisplay.textContent = `${matches} / 6`;

        resetTurn();

        // Check whether the player has won
        if (matches === 6) {

            clearInterval(timerInterval);

            message.textContent =
                `Congratulations! You won in ${moves} moves and ${timerDisplay.textContent}!`;
        }

    } else {

        // Cards do not match
        lockBoard = true;

        setTimeout(() => {

            firstCard.textContent = "?";
            secondCard.textContent = "?";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            resetTurn();

        }, 1000);
    }
}


// Reset the current turn
function resetTurn() {

    firstCard = null;
    secondCard = null;

    lockBoard = false;
}


// Restart the complete game
function restartGame() {

    clearInterval(timerInterval);

    moves = 0;
    matches = 0;
    seconds = 0;

    firstCard = null;
    secondCard = null;

    lockBoard = false;
    timerStarted = false;

    movesDisplay.textContent = "0";
    matchesDisplay.textContent = "0 / 6";
    timerDisplay.textContent = "00:00";

    message.textContent = "";

    createCards();
}


// Restart button event
restartBtn.addEventListener("click", restartGame);


// Start game
createCards();
