const gameBoard = document.getElementById('game-board');
const context = gameBoard.getContext('2d');
const scoreElement = document.getElementById('score');
const gameMessage = document.getElementById('game-message');
const messageText = document.getElementById('message-text');
const playAgainButton = document.getElementById('play-again-button');
const startButton = document.getElementById('start-button');

const upButton = document.getElementById('up-button');
const downButton = document.getElementById('down-button');
const leftButton = document.getElementById('left-button');
const rightButton = document.getElementById('right-button');


const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let direction = 'right';
let score = 0;
let gameOver = false;
let gameInterval; // To store the interval ID
let gameStarted = false;

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (gameBoard.width / gridSize)),
        y: Math.floor(Math.random() * (gameBoard.height / gridSize))
    };
}

function draw() {
    context.clearRect(0, 0, gameBoard.width, gameBoard.height);

    for (let i = 0; i < snake.length; i++) {
        context.fillStyle = i === 0 ? 'green' : 'lime';
        context.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize, gridSize);
    }

    context.fillStyle = 'red';
    context.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
}

function update() {
    if (!gameStarted || gameOver) {
        if(gameOver) {
            clearInterval(gameInterval); // Stop the game loop
            gameMessage.classList.add('visible');
            messageText.textContent = 'Game Over! Score: ' + score;
        }
        return;
    }

    const head = { x: snake[0].x, y: snake[0].y };

    switch (direction) {
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
        case 'left':
            head.x--;
            break;
        case 'right':
            head.x++;
            break;
    }

    if (
        head.x < 0 ||
        head.x >= gameBoard.width / gridSize ||
        head.y < 0 ||
        head.y >= gameBoard.height / gridSize ||
        checkCollision(head)
    ) {
        gameOver = true;
        return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreElement.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }

    draw();
}

function checkCollision(head) {
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function startGame() {
    if (!gameStarted) {
        gameStarted = true;
        startButton.classList.remove('visible');
        resetGame();
    }
}

function resetGame() {
    snake = [{ x: 10, y: 10 }];
    direction = 'right';
    score = 0;
    scoreElement.textContent = score;
    gameOver = false;
    gameMessage.classList.remove('visible');
    generateFood();
    clearInterval(gameInterval); 
    gameInterval = setInterval(update, 100); 
    draw();
}

document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (direction !== 'down') direction = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') direction = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') direction = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') direction = 'right';
            break;
    }
});

playAgainButton.addEventListener('click', resetGame);
startButton.addEventListener('click', startGame);

upButton.addEventListener('click', () => {
    if (direction !== 'down') direction = 'up';
});
downButton.addEventListener('click', () => {
    if (direction !== 'up') direction = 'down';
});
leftButton.addEventListener('click', () => {
    if (direction !== 'right') direction = 'left';
});
rightButton.addEventListener('click', () => {
    if (direction !== 'left') direction = 'right';
});


generateFood();
draw();

