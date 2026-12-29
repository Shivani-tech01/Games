
const gameCards = document.querySelectorAll(".game-card");

gameCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {
        card.style.cursor = "pointer";
    });

});

console.log("Welcome to GameZone!");
