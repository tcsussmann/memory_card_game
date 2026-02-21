const gameBoard = document.getElementById('game-board');
const restartBtn = document.getElementById('restart-btn');

let icons = ["🍎","🍌","🍇","🍒","🍍","🥑","🍓","🍉"]
let cards = [...icons, ...icons]; // Duplicate the icons to create pairs using the spread operator

// Shuffle the cards using the Fisher-Yates algorithm

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// Render the game board

function createBoard() {
    gameBoard.innerHTML = ''; // clear the previous game board

    shuffle(cards).forEach(icon => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.textContent = icon;
        card.dataset.icon = icon; // Store the icon in a data attribute for comparison like data-icon = "🍎"
        card.addEventListener('click', flipCard);
        gameBoard.appendChild(card);
    })
}

// Flip Logic & Board Logic

let flippedCards = []; // Array to keep track of flipped cards
let lockBoard = false;

function flipCard() {
    if (lockBoard || this.classList.contains('flipped')) return; // Prevent flipping if the board is locked or the card is already flipped

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();

    }
}

// Matching Logic & Score

let attempts = 0;

const scoreDisplay = document.createElement('p');
document.body.insertBefore(scoreDisplay, gameBoard);

function updateScore() {
    scoreDisplay.textContent = `Attempts: ${attempts}`; // Attempts: " + attempts"

}
updateScore();

function checkMatch() {
    const [card1, card2] = flippedCards;
    attempts++; // Increment attempts for each pair flipped
    updateScore();

    if (card1.dataset.icon === card2.dataset.icon) {
        flippedCards = []; // Clear the flipped cards array for the next turn
        checkWin();
    } else {
        lockBoard = true; // Lock the board to prevent further clicks
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            lockBoard = false; // Unlock the board after flipping back the cardsd
        }, 1000); // Flip back after 1 second
    }
}

// Restart functionality

restartBtn.addEventListener('click', () => {
    attempts = 0; // resets counter to 0
    updateScore();
    flippedCards = []; // clears any selected cards
    lockBoard = false; // ensures the board is ready for a new game
    createBoard(); // rebuilds and reshuffles all cards
})

// Check for win condition

function checkWin() {
    const allFlipped = [...document.querySelectorAll('.card')].every(card => card.classList.contains('flipped')); // grab all cards on the board and check if they all have the flipped class

    if (allFlipped) {
        setTimeout(() => alert(`You won in ${attempts} attempts!`), 300); // Show a win message after a short delay
    }
}

createBoard();