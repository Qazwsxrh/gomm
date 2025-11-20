const canvas = document.getElementById('map');
const ctx = canvas.getContext('2d');
const info = document.getElementById('info');

let army = 50000;
let castles = 3;
let year = 583;
let jerusalemFreed = false;

const crusaderCastles = [
  { x: 200, y: 200, name: "عكا" },
  { x: 500, y: 150, name: "يافا" },
  { x: 650, y: 300, name: "القدس المحتلة" }
];

function drawMap() {
  ctx.clearRect(0,0,800,500);
  
  // الأرض
  ctx.fillStyle = '#8b5a2b';
  ctx.fillRect(0,0,800,500);
  
  // بيت المقدس
  ctx.fillStyle = '#ffd700';
  ctx.fillRect(600, 250, 100, 100);
  ctx.fillStyle = 'black';
  ctx.fillText("🕋 القدس", 620, 300);

  // قلاع الصليبيين
  crusaderCastles.forEach(c => {
    if (c.x > 0) {
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(c.x, c.y, 80, 80);
      ctx.fillStyle = 'white';
      ctx.fillText(c.name, c.x+10, c.y+40);
    }
  });
}

function attack() {
  if (army < 10000) return alert("الجيش ضعيف!");
  army -= 8000;
  const taken = crusaderCastles.shift();
  if (taken) {
    if (taken.name.includes("القدس")) {
      alert("مبارك! حررت بيت المقدس سنة 583 هـ كما فعل صلاح الدين رحمه الله 🤲");
      jerusalemFreed = true;
    } else {
      alert(`فتحت ${taken.name} بفضل الله!`);
    }
  }
  update();
}

function train() {
  army += 5000;
  update();
}

function pray() {
  army += 3000;
  alert("اللهم انصر الإسلام والمسلمين 🤲");
  update();
}

function update() {
  info.textContent = `الجيش: ${army} ⚔️ | القلاع المتبقية: ${crusaderCastles.length} 🏯 | السنة: ${++year} هـ`;
  drawMap();
  if (crusaderCastles.length === 0) {
    alert("انتصرت! كل فلسطين حرة بفضل الله ثم بفضل صلاح الدين الجديد 👑");
  }
}

setInterval(update, 20000); // كل سنة = 20 ثانية
drawMap();
update();