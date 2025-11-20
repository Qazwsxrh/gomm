const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const hud = document.getElementById('hud');

let player = { x: 400, y: 500, health: 100 };
let enemies = [];
let score = 0;

function spawnEnemy() {
  enemies.push({
    x: Math.random() * 700 + 50,
    y: -50,
    speed: 1 + Math.random() * 2,
    type: ['شيطان', 'نفس أمارة', 'كافر', 'منافق'][Math.floor(Math.random()*4)]
  });
}

function shoot() {
  // صوت دعاء أو آية
  enemies.forEach((e, i) => {
    if (Math.abs(e.x - player.x) < 100) {
      enemies.splice(i, 1);
      score += 100;
      hud.textContent = `الصحة: ${player.health} | الذخيرة: ∞ | القتلى: ${score/100}`;
    }
  });
}

function heal() {
  if (player.health < 100) player.health += 20;
  hud.textContent = `الصحة: ${player.health} | الذخيرة: ∞ | القتلى: ${score/100}`;
}

setInterval(spawnEnemy, 2000);
setInterval(() => {
  ctx.clearRect(0,0,800,600);
  
  // الأرض الخضراء (أرض المعركة)
  ctx.fillStyle = '#27ae60';
  ctx.fillRect(0, 450, 800, 150);

  // اللاعب (مجاهد بدرع الإيمان)
  ctx.fillStyle = '#f1c40f';
  ctx.fillRect(player.x-30, player.y, 60, 80);
  ctx.fillStyle = '#000';
  ctx.fillText("🛡️", player.x-15, player.y+50);

  // الأعداء
  enemies.forEach(e => {
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(e.x-20, e.y += e.speed, 40, 60);
    ctx.fillStyle = 'white';
    ctx.fillText(e.type, e.x-25, e.y-10);

    // إصابة اللاعب
    if (e.y > 480) {
      player.health -= 10;
      hud.textContent = `الصحة: ${player.health} | الذخيرة: ∞ | القتلى: ${score/100}`;
      enemies = enemies.filter(en => en !== e);
    }
    if (player.health <= 0) {
      alert(`استشهدت يا بطل! قتلت ${score/100} عدو للدين 🤲`);
      location.reload();
    }
  });

}, 50);