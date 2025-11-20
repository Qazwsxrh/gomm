const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

let player = { x: 180, y: 450, width: 50, height: 80, lane: 1 };
let obstacles = [];
let coins = [];
let score = 0;
let gameSpeed = 5;
let jumping = false;

const lanes = [100, 200, 300];

function drawPlayer() {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(player.x, player.y, player.width, player.height);
  ctx.fillStyle = '#FDBCB4';
  ctx.fillRect(player.x + 15, player.y + 10, 20, 20); // وجه
}

function moveLeft() {
  if (player.lane > 0) player.lane--;
  player.x = lanes[player.lane];
}
function moveRight() {
  if (player.lane < 2) player.lane++;
  player.x = lanes[player.lane];
}
function jump() {
  if (!jumping) {
    jumping = true;
    let up = setInterval(() => {
      player.y -= 10;
      if (player.y <= 350) {
        clearInterval(up);
        let down = setInterval(() => {
          player.y += 10;
          if (player.y >= 450) {
            clearInterval(down);
            jumping = false;
          }
        }, 20);
      }
    }, 20);
  }
}

setInterval(() => {
  score += 10;
  scoreElement.textContent = `النقاط: ${score}`;
  if (score % 1000 === 0) gameSpeed += 1;
}, 100);

setInterval(() => {
  if (Math.random() < 0.3) {
    obstacles.push({
      x: lanes[Math.floor(Math.random() * 3)],
      y: -100,
      width: 60,
      height: 60
    });
  }
}, 1500);

function gameLoop() {
  ctx.clearRect(0, 0, 400, 600);

  // الصراط
  ctx.fillStyle = '#FFD700';
  ctx.fillRect(100, 0, 200, 600);

  // كلب الحراسة (يحرس الطريق)
  ctx.fillStyle = '#8B4513';
  ctx.fillRect(player.x - 10, player.y + 120, 70, 50);

  drawPlayer();

  // العقبات (معاصي)
  obstacles.forEach((obs, i) => {
    ctx.fillStyle = 'red';
    ctx.fillRect(obs.x, obs.y += gameSpeed, obs.width, obs.height);
    if (obs.y > 600) obstacles.splice(i, 1);
    if (player.y < obs.y + obs.height && player.y + player.height > obs.y &&
        player.x < obs.x + obs.width && player.x + player.width > obs.x) {
      alert(`انحرفت عن الصراط! النقاط: ${score} 🤲`);
      score = 0;
      obstacles = [];
    }
  });

  requestAnimationFrame(gameLoop);
}

gameLoop();