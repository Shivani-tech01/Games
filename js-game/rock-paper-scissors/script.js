
const choiceButtons = document.querySelectorAll(".choice-btn");

const resultText = document.querySelector("#result");

const playerChoiceText = document.querySelector("#player-choice");

const computerChoiceText = document.querySelector("#computer-choice");

const playerScoreText = document.querySelector("#player-score");

const computerScoreText = document.querySelector("#computer-score");

const resetBtn = document.querySelector("#reset-btn");


// Available choices
const choices = ["rock", "paper", "scissors"];


// Score variables
let playerScore = 0;

let computerScore = 0;


// Add click event to all choice buttons
choiceButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const playerChoice = button.dataset.choice;

        playGame(playerChoice);

    });

});


// Main game function
function playGame(playerChoice) {

    // Generate computer's random choice
    const randomIndex = Math.floor(Math.random() * 3);

    const computerChoice = choices[randomIndex];


    // Display choices
    playerChoiceText.textContent =
        `Your choice: ${playerChoice}`;

    computerChoiceText.textContent =
        `Computer choice: ${computerChoice}`;


    // Check winner
    if (playerChoice === computerChoice) {

        resultText.textContent = "It's a Draw! 🤝";

    }

    else if (

        (playerChoice === "rock" &&
         computerChoice === "scissors") ||

        (playerChoice === "paper" &&
         computerChoice === "rock") ||

        (playerChoice === "scissors" &&
         computerChoice === "paper")

    ) {

        resultText.textContent = "You Win! 🎉";

        playerScore++;

    }

    else {

        resultText.textContent = "Computer Wins! 🤖";

        computerScore++;

    }


    // Update scoreboard
    playerScoreText.textContent = playerScore;

    computerScoreText.textContent = computerScore;

}


// Reset score
resetBtn.addEventListener("click", () => {

    playerScore = 0;

    computerScore = 0;

    playerScoreText.textContent = 0;

    computerScoreText.textContent = 0;

    resultText.textContent = "Make your move!";

    playerChoiceText.textContent = "Your choice: -";

    computerChoiceText.textContent = "Computer choice: -";

});
