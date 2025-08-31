let gameSeq = [];
let userSeq = [];

let level = 0;
let started = false;
let h3 = document.querySelector("h3");

let btns = ["green", "red", "yellow", "blue"];

//to start the game when the user clicks any key
document.addEventListener("keypress", function () {
  //game should only start once
  if (started == false) {
    started = true;
    levelUp();
  }
});

//to generate a random color and push it to the game sequence
function levelUp() {
  userSeq = [];
  level++;
  h3.innerHTML = `Level ${level}`;
  let randomNum = Math.floor(Math.random() * 4);
  let randColor = btns[randomNum];
  let randBtn = document.querySelector(`#${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);
  gameFlash(randBtn);
}

//flash the button
function gameFlash(randBtn) {
  randBtn.classList.add("flash");
  setTimeout(function () {
    randBtn.classList.remove("flash");
  }, 500);
}

//when the user clicks a button
function userFlash(randBtn) {
  randBtn.classList.add("userflash");
  setTimeout(function () {
    randBtn.classList.remove("userflash");
  }, 500);
}

//creting button pressed function
function btnPressed() {
  let btn = this;
  userFlash(btn);
  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);
  console.log(userSeq);
  checkAns(userSeq.length - 1);
}

let allbtns = document.querySelectorAll(".btn");
//to get the button color by addin eventlistener to each button
for (let btn of allbtns) {
  btn.addEventListener("click", btnPressed);
}

//creating a checkAns function which will check if the user has entered the correct sequence or not
function checkAns(idx) {
  //   idx = level - 1;
  if (userSeq[idx] == gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(function () {
        levelUp();
      }, 1000);
    }
  } else {
    h3.innerHTML = `GAME OVER! Your score whas ${level}, Press any key to restart the game`;
    document.body.style.backgroundColor = "red";
    setTimeout(() => {
      document.body.style.backgroundColor = "white";
    }, 1000);
    reset();
  }
}

//resetting the game
function reset() {
  gameSeq = [];
  userSeq = [];
  level = 0;
  started = false;
}
