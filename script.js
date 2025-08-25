`use strict`;

let again = document.querySelector(".again");
let check = document.querySelector(".check");
let score = document.querySelector(".score");
let highscore = document.querySelector(".highscore");
let msg = document.querySelector(".message");
let num = document.querySelector(".number");
let Score = 20;
let highScoreNum = 0;

let rand = Math.floor(Math.random() * 20 + 1);
console.log(rand);
check.addEventListener("click", () => {
  let guess = document.querySelector(".guess").value;
  if (!guess) {
    msg.textContent = " ⛔️ No Number";
  } else if (guess == rand) {
    msg.textContent = "🎉 Correct Number";
    document.body.style.backgroundColor = "#60b347";
    if (Score > highScoreNum) {
      highScoreNum = Score;
      highscore.textContent = highScoreNum;
    }
    num.style.width = "30rem";
    num.textContent = rand;
  } else if (guess > rand) {
    if (Score > 1) {
      msg.textContent = " ⏫ Too High";
      Score -= 1;
      score.textContent = Score;
    } else {
      msg.textContent = "❌ You are loser";
      Score -= 1;
      score.textContent = Score;
      document.body.style.backgroundColor = "red";
    }
  } else if (guess < rand) {
    if (Score > 1) {
      msg.textContent = "⏬ Too Low";
      Score -= 1;
      score.textContent = Score;
    } else {
      msg.textContent = "❌ You are loser";
      Score -= 1;
      score.textContent = Score;
      document.body.style.backgroundColor = "red";
    }
  }
});
again.addEventListener("click", () => {
  document.body.style.backgroundColor = "#222222";
  msg.textContent = "Start guessing...";
  Score = 20;
  score.textContent = 20;
  rand = Math.floor(Math.random() * 20 + 1);
  document.querySelector(".guess").value = "";
  num.textContent = "?";
  console.log(rand);
  num.style.width = "15rem";
});
