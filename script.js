const submitBtn = document.getElementById("submit");
const gameDiv = document.getElementById("game");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayer = "X";
let currentName = "";
let gameActive = true;

// Winning combinations
const winPatterns = [
  [1,2,3],[4,5,6],[7,8,9],
  [1,4,7],[2,5,8],[3,6,9],
  [1,5,9],[3,5,7]
];

// Start game
submitBtn.addEventListener("click", () => {
  player1 = document.getElementById("player-1").value.trim();
  player2 = document.getElementById("player-2").value.trim();

  if (!player1 || !player2) return;

  document.getElementById("player-form").style.display = "none";
  gameDiv.style.display = "block";

  currentPlayer = "X";
  currentName = player1;

  message.textContent = `${currentName}, you're up`;
});

// Handle cell click
cells.forEach(cell => {
  cell.addEventListener("click", () => {
    if (!gameActive || cell.textContent !== "") return;

    cell.textContent = currentPlayer;

    if (checkWinner()) {
      message.textContent = `${currentName} congratulations you won!`;
      gameActive = false;
      return;
    }

    // Switch player
    if (currentPlayer === "X") {
      currentPlayer = "O";
      currentName = player2;
    } else {
      currentPlayer = "X";
      currentName = player1;
    }

    message.textContent = `${currentName}, you're up`;
  });
});

// Check winner
function checkWinner() {
  return winPatterns.some(pattern => {
    const [a, b, c] = pattern;
    return (
      document.getElementById(a).textContent === currentPlayer &&
      document.getElementById(b).textContent === currentPlayer &&
      document.getElementById(c).textContent === currentPlayer
    );
  });
}