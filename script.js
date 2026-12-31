const surahs = [
  {num:1, name:"الفاتحة", type:"مكية", ayahs:7},
  {num:2, name:"البقرة", type:"مدنية", ayahs:286},
  {num:3, name:"آل عمران", type:"مدنية", ayahs:200},
  {num:4, name:"النساء", type:"مدنية", ayahs:176},
  {num:5, name:"المائدة", type:"مدنية", ayahs:120},
  {num:6, name:"الأنعام", type:"مكية", ayahs:165},
  {num:7, name:"الأعراف", type:"مكية", ayahs:206},
  {num:8, name:"الأنفال", type:"مدنية", ayahs:75},
  {num:9, name:"التوبة", type:"مدنية", ayahs:129},
  {num:10, name:"يونس", type:"مكية", ayahs:109}
];

const prayerTimes = [
  {name:"الفجر", time:"05:20", active:true},
  {name:"الشروق", time:"06:44"},
  {name:"الظهر", time:"12:31"},
  {name:"العصر", time:"02:09"},
  {name:"المغرب", time:"05:18"},
  {name:"العشاء", time:"06:41"}
];

let tasbihCount = 0;
let isPlaying = false;

function incrementTasbih() {
  tasbihCount++;
  const display = document.getElementById('tasbih-count');
  display.textContent = tasbihCount;
  display.style.transform = 'scale(1.18)';
  setTimeout(() => display.style.transform = 'scale(1)', 120);

  const soundToggle = document.getElementById('soundToggle');
  if (soundToggle && soundToggle.checked) {
    const audio = document.getElementById('tasbihSound');
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(()=>{});
    }
  }
}

function resetTasbih() {
  tasbihCount = 0;
  document.getElementById('tasbih-count').textContent = '0';
}

function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');
  else document.getElementById('home').classList.add('active');

  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  if (pageId === 'home') {
    document.querySelector('.nav-item:nth-child(4)').classList.add('active');
  }
}

function renderPrayerTimes() {
  const list = document.getElementById('prayerList');
  if (!list) return;
  list.innerHTML = prayerTimes.map(p => `
    <div class="prayer-item ${p.active ? 'active' : ''}">
      <span>${p.name}</span>
      <span class="time">${p.time}</span>
    </div>
  `).join('');
}

function renderSurahs(filter = '') {
  const list = document.getElementById('surahList');
  if (!list) return;
  const filtered = surahs.filter(s => s.name.includes(filter) || s.num.toString().includes(filter));
  list.innerHTML = filtered.map(s => `
    <div class="surah-item">
      <div class="surah-num">${s.num}</div>
      <div class="surah-info">
        <div>${s.name}</div>
        <small>${s.type} - ${s.ayahs} آية</small>
      </div>
    </div>
  `).join('');
}

function filterSurahs(value) {
  renderSurahs(value);
}

function showHadith(book) {
  const content = document.getElementById('hadithContent');
  const samples = {
    bukhari: "«إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى» - متفق عليه",
    muslim: "«من كان يؤمن بالله واليوم الآخر فليقل خيراً أو ليصمت» - رواه مسلم",
    abudawud: "«اتقوا الله حيثما كنتم» - رواه أبو داود",
    tirmidhi: "«المسلم من سلم المسلمون من لسانه ويده» - رواه الترمذي"
  };
  content.innerHTML = `<div class="hadith-item"><p>${samples[book] || 'حديث منتقى'}</p></div>`;
}

function globalSearch(query) {
  if (!query.trim()) return;
  // Simple search simulation
  console.log("Searching for:", query);
}

function showNotification() {
  alert("لا توجد إشعارات جديدة حالياً");
}

function toggleRadio() {
  const btn = document.getElementById('playBtn');
  const wave = document.getElementById('wave');
  isPlaying = !isPlaying;
  btn.textContent = isPlaying ? '⏸' : '▶';
  
  if (wave) {
    wave.querySelectorAll('span').forEach(bar => {
      bar.style.animationPlayState = isPlaying ? 'running' : 'paused';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderPrayerTimes();
  renderSurahs();

  const wave = document.getElementById('wave');
  if (wave) {
    for (let i = 0; i < 14; i++) {
      const bar = document.createElement('span');
      bar.style.animationDelay = (i * 0.08) + 's';
      bar.style.animationPlayState = 'paused';
      wave.appendChild(bar);
    }
  }

  const playBtn = document.getElementById('playBtn');
  if (playBtn) playBtn.addEventListener('click', toggleRadio);

  navigate('home');
});
