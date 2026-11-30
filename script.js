
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const livesText = document.getElementById("lives");
const levelText = document.getElementById("level");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;

let monkey = {
    x: 360,
    y: 410,
    width: 80,
    height: 65,
    speed: 7
};

let banana = {
    x: 200,
    y: -30,
    width: 30,
    height: 35,
    speed: 4
};

let score = 0;
let lives = 3;
let level = 1;

let running = false;
let gameOver = false;
let paused = false;

let leftPressed = false;
let rightPressed = false;

function resetBanana() {
    banana.x = Math.random() * (WIDTH - banana.width);
    banana.y = -40;
}

function drawBackground() {
    ctx.fillStyle = "#86c96b";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    // Jungle trees
    for (let x = 30; x < WIDTH; x += 150) {
        ctx.fillStyle = "#795548";
        ctx.fillRect(x, 80, 20, 340);

        ctx.fillStyle = "#166534";
        ctx.beginPath();
        ctx.arc(x + 10, 75, 45, 0, Math.PI * 2);
        ctx.fill();
    }

    // Ground
    ctx.fillStyle = "#654321";
    ctx.fillRect(0, 465, WIDTH, 35);
}

function drawMonkey() {
    // Body
    ctx.fillStyle = "#8B4513";
    ctx.fillRect(
        monkey.x + 10,
        monkey.y + 15,
        60,
        50
    );

    // Face
    ctx.fillStyle = "#ffcc99";
    ctx.beginPath();
    ctx.arc(
        monkey.x + 40,
        monkey.y + 20,
        23,
        0,
        Math.PI * 2
    );
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.arc(monkey.x + 32, monkey.y + 15, 3, 0, Math.PI * 2);
    ctx.arc(monkey.x + 48, monkey.y + 15, 3, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(
        monkey.x + 40,
        monkey.y + 22,
        9,
        0.2,
        Math.PI - 0.2
    );
    ctx.stroke();
}

function drawBanana() {
    ctx.save();
    ctx.translate(banana.x + 15, banana.y + 17);
    ctx.rotate(-0.5);

    ctx.fillStyle = "#FFD700";
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function updateScoreboard() {
    scoreText.textContent = "Score: " + score;
    livesText.textContent = "Lives: " + lives;
    levelText.textContent = "Level: " + level;
}

function drawMessage(title, subtitle) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    ctx.fillRect(150, 160, 500, 170);

    ctx.textAlign = "center";
    ctx.fillStyle = "#FFD700";
    ctx.font = "bold 42px Arial";
    ctx.fillText(title, WIDTH / 2, 225);

    ctx.fillStyle = "white";
    ctx.font = "22px Arial";
    ctx.fillText(subtitle, WIDTH / 2, 275);
}

function update() {
    if (!running || paused || gameOver) return;

    if (leftPressed) monkey.x -= monkey.speed;
    if (rightPressed) monkey.x += monkey.speed;

    monkey.x = Math.max(
        0,
        Math.min(WIDTH - monkey.width, monkey.x)
    );

    banana.y += banana.speed;

    // Banana collision
    if (
        monkey.x < banana.x + banana.width &&
        monkey.x + monkey.width > banana.x &&
        monkey.y < banana.y + banana.height &&
        monkey.y + monkey.height > banana.y
    ) {
        score += 10;
        level = Math.floor(score / 50) + 1;
        banana.speed = 4 + (level - 1) * 0.7;
        resetBanana();
        updateScoreboard();
    }

    // Missed banana
    if (banana.y > HEIGHT) {
        lives--;
        resetBanana();
        updateScoreboard();

        if (lives <= 0) {
            gameOver = true;
            running = false;
        }
    }
}

function draw() {
    drawBackground();
    drawMonkey();
    drawBanana();

    if (!running && !gameOver) {
        drawMessage("MONKEY GAME", "Press Start Game to Play");
    }

    if (paused) {
        drawMessage("PAUSED", "Press Resume to Continue");
    }

    if (gameOver) {
        drawMessage("GAME OVER!", "Final Score: " + score);
    }
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

document.getElementById("startBtn").addEventListener("click", () => {
    if (gameOver) return;
    running = true;
    paused = false;
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    if (!running && !paused) return;

    paused = !paused;
    if (paused) {
        document.getElementById("pauseBtn").textContent = "Resume";
    } else {
        document.getElementById("pauseBtn").textContent = "Pause";
    }
});

document.getElementById("restartBtn").addEventListener("click", () => {
    score = 0;
    lives = 3;
    level = 1;

    monkey.x = 360;
    banana.speed = 4;

    gameOver = false;
    paused = false;
    running = true;

    document.getElementById("pauseBtn").textContent = "Pause";

    resetBanana();
    updateScoreboard();
});

window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
        leftPressed = true;
        e.preventDefault();
    }

    if (e.key === "ArrowRight") {
        rightPressed = true;
        e.preventDefault();
    }
});

window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft") leftPressed = false;
    if (e.key === "ArrowRight") rightPressed = false;
});

function moveMonkey(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = WIDTH / rect.width;

    monkey.x = (e.clientX - rect.left) * scaleX - monkey.width / 2;
    monkey.x = Math.max(0, Math.min(WIDTH - monkey.width, monkey.x));
}

canvas.addEventListener("pointerdown", moveMonkey);
canvas.addEventListener("pointermove", (e) => {
    if (e.buttons || e.pointerType === "touch") {
        moveMonkey(e);
    }
});

updateScoreboard();
gameLoop();
