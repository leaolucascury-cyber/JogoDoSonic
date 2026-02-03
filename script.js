const sonic = document.querySelector(".sonic");
const eggman = document.querySelector(".eggman");
const fundo = document.querySelector(".fundo");

const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

let score = 0;
let scoreTimer;
let gameLoop;
const scoreValue = document.getElementById("scoreValue");

let gameRunning = false;

function startGame() {
    startScreen.style.display = "none";
    gameRunning = true;


    scoreTimer = setInterval(() => {
        score++;
        scoreValue.textContent = score;
    }, 1000);


    gameLoop = setInterval(() => {
        const eggmanPosition = eggman.offsetLeft;
        const sonicPosition = +window
            .getComputedStyle(sonic)
            .bottom.replace("px", "");

        if (eggmanPosition < 110 && eggmanPosition > 0 && sonicPosition < 220) {


            eggman.style.animation = "none";
            eggman.style.left = `${eggmanPosition}px`;
            sonic.style.animation = "none";
            sonic.src = "./Arquivos/Sonic-Loss.gif";
            fundo.src = "./Arquivos/GameoverSMB-1.png";


            clearInterval(scoreTimer);
            clearInterval(gameLoop);

            restartBtn.style.display = "inline-block";
        }
    }, 10);
}

function jump() {
    if (!gameRunning) return;

    if (!sonic.classList.contains("jump")) {
        sonic.classList.add("jump");
        sonic.src = "./Arquivos/Sonic-Jump.gif";
    }

    setTimeout(() => {
        sonic.classList.remove("jump");
        sonic.src = "./Arquivos/Sonic.gif";
    }, 900);
}

// EVENTOS
startBtn.addEventListener("click", startGame);

restartBtn.addEventListener("click", () => {
    location.reload(); // reinicia o jogo inteiro
});

document.addEventListener("click", jump);
document.addEventListener("keydown", e => {
    if (e.code === "Space" || e.code === "ArrowUp") jump();
});
document.addEventListener("touchstart", jump);
