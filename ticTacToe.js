let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContner = document.querySelector(".msg-cont");
let msg = document.querySelector("#msg");

let turn0 = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetGame = () => {
  turn0 = true;
  enableBoxes();
  msgContner.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (box.innerText === "") {  // Only allow clicks on empty boxes
      if (turn0) {
        box.innerText = "0";
        turn0 = false;
      } else {
        box.innerText = "X";
        turn0 = true;
      }
      box.disabled = true;

      winnerCheck();
    }
  });
});

const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = ""; // Set to empty string for a fresh game
  });
};

const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContner.classList.remove("hide");
  disableBoxes();  // Disable all boxes after a winner is found
};

const winnerCheck = () => {
  for (let pattern of winPatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("winner", pos1Val);
        showWinner(pos1Val);  // Show winner when a pattern is matched
        return;  // Exit the function to prevent further checks
      }
    }
  }

  // Check for a draw (no empty boxes left)
  let isDraw = true;
  boxes.forEach(box => {
    if (box.innerText === "") {
      isDraw = false;
    }
  });
  
  if (isDraw) {
    msg.innerText = "It's a draw!";
    msgContner.classList.remove("hide");
    disableBoxes();  // Disable all boxes if it's a draw
  }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
