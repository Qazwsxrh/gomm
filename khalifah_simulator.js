const events = [
  { q: "تاجر سرق من الخزانة.. ماذا تفعل؟", 
    a: ["تقطع يده (شرع الله)", "تسامحه وتعظه", "تجعله يرد المال + غرامة"],
    e: [[-5,5,10,15,5], [10,-10,-5,5,10], [-10,0,5,10,-5]] },
  { q: "الروم يهاجمون الحدود!", 
    a: ["ترسل الجيش بقيادة القادة", "تفاوضهم بالجزية", "تدعو للجهاد وتخرج بنفسك"],
    e: [[-10,-15,20,5,15], [15,-20,-10,0,5], [-20,10,30,20,20]] },
  { q: "القحط أصاب البلاد..", 
    a: ["تفتح صوامع الدولة مجانًا", "تستورد الطعام من مصر", "تدعو لصلاة الاستسقاء فقط"],
    e: [[-30,25,-5,10,20], [-20,5,0,5,10], [0,15,0,5,30]] },
  { q: "عالم كبير يطلب منك مناظرة الملحدين", 
    a: ["ترسل تلاميذه", "تذهب بنفسك", "ترفض وتقول نحن نعبد الله"],
    e: [[5,5,0,10,15], [0,20,5,15,20], [-10,-10,-10,0,-10]] }
];

let gold = 10000, happiness = 70, army = 80, justice = 75, faith = 90, year = 1447;
let currentEvent = 0;

function updateStats() {
  document.getElementById('gold').textContent = gold;
  document.getElementById('happiness').textContent = happiness;
  document.getElementById('army').textContent = army;
  document.getElementById('justice').textContent = justice;
  document.getElementById('faith').textContent = faith;
  document.getElementById('year').textContent = ++year;
  
  if (happiness <= 0 || army <= 0 || justice <= 0) {
    alert(`انتهت خلافتك في سنة ${year} هـ بسبب الظلم أو الضعف 🤲`);
    location.reload();
  }
  if (year >= 1500) {
    alert(`بارك الله فيك! حكمت بالعدل 53 سنة وازدهرت الخلافة الإسلامية 👑`);
    location.reload();
  }
}

function decision(choice) {
  const e = events[currentEvent].e[choice];
  gold += e[0]*100; happiness += e[1]; army += e[2]; justice += e[3]; faith += e[4];
  
  document.getElementById('result').style.display = 'block';
  document.getElementById('result').innerHTML = `<p>تم تطبيق القرار بنجاح 🤲</p>`;
  
  setTimeout(() => {
    document.getElementById('result').style.display = 'none';
    currentEvent = Math.floor(Math.random() * events.length);
    document.getElementById('event').textContent = events[currentEvent].q;
    document.querySelectorAll('button')[0].textContent = events[currentEvent].a[0];
    document.querySelectorAll('button')[1].textContent = events[currentEvent].a[1];
    document.querySelectorAll('button')[2].textContent = events[currentEvent].a[2];
    updateStats();
  }, 1500);
}

// بدء اللعبة
document.getElementById('event').textContent = events[0].q;
document.querySelectorAll('button')[0].textContent = events[0].a[0];
document.querySelectorAll('button')[1].textContent = events[0].a[1];
document.querySelectorAll('button')[2].textContent = events[0].a[2];
setInterval(updateStats, 30000); // كل سنة هجرية = 30 ثانية