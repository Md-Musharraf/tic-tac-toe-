const btns = document.querySelectorAll("main button");
const p = document.querySelector(".msg");
const newBtn = document.querySelector(".new");
const restartBtn = document.querySelector(".restart");

let turn = true;
let winnerPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const disableBox = () => {
  for (let btn of btns) {
    btn.disabled = true;
  }
};
const enableBox = () => {
  for (let btn of btns) {
    btn.disabled = false;
    btn.innerHTML = "";
    p.style.visibility = "hidden";
  }
};

restartBtn.addEventListener("click", () => {
  turn = true;
  enableBox();
});
newBtn.addEventListener("click", () => {
  turn = true;
  enableBox();
});

btns.forEach((btn) => {
  btn.addEventListener("click", () => {
    let r = Math.trunc(Math.random() * 256);
    let g = Math.trunc(Math.random() * 256);
    let b = Math.trunc(Math.random() * 256);

    if (turn == true) {
      btn.innerHTML = "X";
      btn.style.color = `rgb(${r},${g},${b})`;
      turn = false;
      btn.disabled = true;
    } else {
      btn.innerHTML = "O";
      btn.style.color = `rgb(${r},${g},${b})`;
      turn = true;
      btn.disabled = true;
    }
    checkWinner();
  });
});

let checkWinner = () => {
  for (let pattern of winnerPattern) {
    let val1 = btns[pattern[0]].innerHTML;
    let val2 = btns[pattern[1]].innerHTML;
    let val3 = btns[pattern[2]].innerHTML;

    if (val1 != "" && val2 != "" && val3 != "") {
      if (val1 === val2 && val2 === val3) {
        p.innerHTML = `great, winner is :- ${val1}`;
        p.style.visibility = "visible";
        disableBox();
      }
    }
  }
};
