const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const tasksDiv = document.getElementById('tasks');

let players = [];
let impostor = null;
let tasks = 5;

for(let i = 0; i < 8; i++) {
  players.push({
    x: Math.random()*700 + 50,
    y: Math.random()*400 + 100,
    color: ['#3498db','#2ecc71','#e67e22','#9b59b6','#e74c3c','#f1c40f'][Math.floor(Math.random()*6)],
    name: ['أحمد','عمر','خالد','يوسف','بلال','زيد','عثمان','علي'][i]
  });
}
// اختيار منافق عشوائي
impostor = players[Math.floor(Math.random()*players.length)];

function doTask() {
  if (tasks > 0) {
    tasks--;
    tasksDiv.textContent = `المهمات المتبقية: ${tasks}`;
    if (tasks === 0) {
      alert("انتهت المهمات! المؤمنون انتصروا 🤲");
      location.reload();
    }
  }
}

function report() {
  let guess = prompt("اكتب اسم المنافق الذي تشك فيه:");
  if (guess === impostor.name) {
    alert(`صحيح! ${impostor.name} كان المنافق فعلاً! المؤمنون فازوا 🔍`);
    location.reload();
  } else {
    alert("خطأ! هذا مؤمن صالح.. المنافق لا يزال بيننا!");
  }
}

setInterval(() => {
  ctx.clearRect(0,0,800,600);
  
  // خلفية المسجد
  ctx.fillStyle = '#0f4c75';
  ctx.fillRect(0,0,800,600);
  ctx.fillStyle = '#f1c40f';
  ctx.fillRect(300,100,200,400); // المئذنة

  players.forEach(p => {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, 60, 100);
    ctx.fillStyle = 'white';
    ctx.fillText(p.name, p.x+5, p.y+120);
    if (p === impostor) {
      ctx.fillText("👿", p.x+20, p.y-10); // تلميح خفيف
    }
  });

  // حركة عشوائية
  players.forEach(p => {
    p.x += Math.random() > 0.5 ? 2 : -2;
    if (p.x < 50 || p.x > 700) p.x = 400;
  });

}, 100);