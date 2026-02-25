const women = [
    { name: "Ada Lovelace", img: "images/ada.png" },
    { name: "Marie Curie", img: "images/maria.png" },
    { name: "Malala Yousafzai", img: "images/malala.png" },
    { name: "Frida Kahlo", img: "images/frida.png" },
    { name: "Oprah Winfrey", img: "images/oprah.png" }
];


const board = document.getElementById("gameBoard");
const timerElement = document.getElementById("timer");
const movesElement = document.getElementById("moves");
const restartBtn = document.getElementById("restartBtn");
const overlay = document.getElementById("overlay");
const finalTime = document.getElementById("finalTime");
const finalMoves = document.getElementById("finalMoves");
const playAgain = document.getElementById("playAgain");

let cardsData = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matchedPairs = 0;
let timer = 0;
let interval = null;

function startGame() {
    board.innerHTML = "";
    cardsData = [];
    firstCard = null;
    secondCard = null;
    lockBoard = false;
    moves = 0;
    matchedPairs = 0;
    timer = 0;
    movesElement.textContent = "0";
    timerElement.textContent = "0";

    clearInterval(interval);
    interval = setInterval(() => {
        timer++;
        timerElement.textContent = timer;
    }, 1000);

    women.forEach(woman => {
        cardsData.push({ type: "image", value: woman.name, content: woman.img });
        cardsData.push({ type: "name", value: woman.name, content: woman.name });
    });

    cardsData.sort(() => 0.5 - Math.random());

    cardsData.forEach(data => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.value = data.value;

        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">?</div>
                <div class="card-back">
                    ${data.type === "image"
                        ? `<img src="${data.content}" />`
                        : `<p>${data.content}</p>`
                    }
                </div>
            </div>
        `;

        card.addEventListener("click", () => flipCard(card));
        board.appendChild(card);
    });
}

function flipCard(card) {
    if (lockBoard) return;
    if (card === firstCard) return;

    card.classList.add("flip");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    lockBoard = true;
    moves++;
    movesElement.textContent = moves;

    checkMatch();
}

function checkMatch() {
    if (firstCard.dataset.value === secondCard.dataset.value) {
        matchedPairs++;
        if (matchedPairs === women.length) {
            clearInterval(interval);
            finalTime.textContent = timer;
            finalMoves.textContent = moves;
            overlay.classList.add("show");
        }
        resetTurn();
    } else {
        setTimeout(() => {
            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");
            resetTurn();
        }, 1000);
    }
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

restartBtn.addEventListener("click", startGame);

playAgain.addEventListener("click", () => {
    overlay.classList.remove("show");
    startGame();
});

startGame();

