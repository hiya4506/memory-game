const icons = [
    "fa-heart",
"fa-star",
"fa-crown",
"fa-gem",
"fa-gift",
"fa-cookie",
"fa-cake-candles",
"fa-ice-cream",
"fa-pizza-slice",
"fa-apple-whole",
"fa-lemon",
"fa-carrot",
"fa-seedling",
"fa-leaf",
"fa-clover",
"fa-tree",
"fa-sun",
"fa-cloud",
"fa-rainbow",
"fa-snowflake",
"fa-moon",
"fa-fire",
"fa-bolt",
"fa-droplet",
"fa-fish",
"fa-frog",
"fa-dog",
"fa-cat",
"fa-dove",
"fa-dragon",
"fa-otter",
"fa-kiwi-bird",
"fa-paw",
"fa-feather",
"fa-bug",
"fa-spider",
"fa-bone",
"fa-ghost",
"fa-wand-magic-sparkles",
"fa-hat-wizard",
"fa-shield-heart",
"fa-lock",
"fa-key",
"fa-chess-knight",
"fa-chess-queen",
"fa-trophy",
"fa-medal",
"fa-coins",
"fa-sack-dollar",
"fa-shop",
"fa-house",
"fa-campground",
"fa-mountain",
"fa-map",
"fa-compass"
];

let board = document.getElementById("board");
let timer = document.getElementById("timer");
let message = document.getElementById("message");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

let seconds = 0;
let interval;

function shuffle(array) {

    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    return array;
}


function startTimer() {
    clearInterval(interval);
    seconds = 0;
    timer.innerHTML = "00:00:00";
    interval = setInterval(function () {
        seconds++;
        let hr = Math.floor(seconds / 3600);
        let min = Math.floor((seconds % 3600) / 60);
        let sec = seconds % 60;

        if (hr < 10) hr = "0" + hr;
        if (min < 10) min = "0" + min;
        if (sec < 10) sec = "0" + sec;

        timer.innerHTML = hr + ":" + min + ":" + sec;
    }, 1000);
}


function createBoard() {
    board.innerHTML = "";
    matchedPairs = 0;
    message.innerHTML = "";
    let selectedIcons = icons.slice(0, 8);
    let gameIcons = selectedIcons.concat(selectedIcons);
    shuffle(gameIcons);

    for (let i = 0; i < gameIcons.length; i++) {
        let card = document.createElement("div");
        card.className = "card";
        card.setAttribute("data-icon", gameIcons[i]);
        card.innerHTML = '<i class="fa-solid ' + gameIcons[i] + '"></i>';
        card.addEventListener("click", flipCard);
        board.appendChild(card);
    }
    startTimer();
}

function flipCard() {

    if (lockBoard)
        return;
    if (this == firstCard)
        return;
    this.classList.add("flip");
    if (firstCard == null) {
        firstCard = this;
    }
    else {
        secondCard = this;
        checkMatch();
    }
}

function checkMatch() {

    if (firstCard.dataset.icon == secondCard.dataset.icon) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matchedPairs++;
        firstCard = null;
        secondCard = null;

        if (matchedPairs == 8) {
            clearInterval(interval);
            message.innerHTML = "🎉 Congratulations! Time: " + timer.innerHTML;
        }

    }
    else {
        lockBoard = true;
        setTimeout(function () {
            firstCard.classList.remove("flip");
            secondCard.classList.remove("flip");
            firstCard = null;
            secondCard = null;
            lockBoard = false;
        }, 1000);
    }
}

document.getElementById("restart").addEventListener("click", createBoard);
createBoard();