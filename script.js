const submitBtn = document.getElementById("submit");
const gameDiv = document.getElementById("game");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let current = "x";
let currentName = "";
let active = true;

const wins = [
  [1,2,3],[4,5,6],[7,8,9],
  [1,4,7],[2,5,8],[3,6,9],
  [1,5,9],[3,5,7]
];

// Start game
submitBtn.onclick = () => {
  player1 = document.getElementById("player1").value.trim();
  player2 = document.getElementById("player2").value.trim();

  if (!player1 || !player2) return;

  document.getElementById("player-form").style.display = "none";
  gameDiv.style.display = "block";

  // ✅ MUST SET THESE BEFORE MESSAGE
  current = "x";
  currentName = player1;

  // ✅ MUST BE IMMEDIATE
  message.textContent = `${currentName}, you're up`;
};

// Click cell
cells.forEach(cell => {
  cell.onclick = () => {
    if (!active || cell.textContent !== "") return;

    cell.textContent = current;

    if (checkWin()) {
      message.textContent = `${currentName} congratulations you won!`;
      active = false;
      return;
    }

    if (current === "x") {
      current = "o";
      currentName = player2;
    } else {
      current = "x";
      currentName = player1;
    }

    message.textContent = `${currentName}, you're up`;
  };
});

function checkWin() {
  return wins.some(([a,b,c]) => {
    return (
      document.getElementById(a).textContent === current &&
      document.getElementById(b).textContent === current &&
      document.getElementById(c).textContent === current
    );
  });
}