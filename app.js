const GAMES = {
  sayisal: { name: 'Sayısal Loto', count: 6, min: 1, max: 49, colors: ['#e94560','#f5f5f5','#ffd700','#00bfff','#32cd32','#ff69b4','#ff8c00','#9370db','#00fa9a','#ff4500'] },
  sans:    { name: 'Şans Topu',    count: 5, min: 1, max: 34, colors: ['#e94560','#f5f5f5','#ffd700','#00bfff','#32cd32','#ff69b4','#ff8c00','#9370db','#00fa9a','#ff4500'], bonus: { min: 1, max: 14, color: '#e94560' } },
  onnumara:{ name: 'On Numara',   count: 10, min: 1, max: 80, colors: ['#e94560','#f5f5f5','#ffd700','#00bfff','#32cd32','#ff69b4','#ff8c00','#9370db','#00fa9a','#ff4500'] }
};

const els = {
  tabs: document.querySelectorAll('.game-btn'),
  container: document.getElementById('ballsContainer'),
  lever: document.getElementById('lever'),
  results: document.getElementById('results'),
  copyBtn: document.getElementById('copyBtn'),
  downloadBtn: document.getElementById('downloadBtn'),
  historyList: document.getElementById('historyList'),
  clearHistory: document.getElementById('clearHistory'),
  toast: document.getElementById('toast')
};

let currentGame = 'sayisal';
let currentNumbers = [];
let isSpinning = false;
let history = [];

function init() {
  loadHistory();
  renderHistory();
  bindEvents();
  renderBalls();
  setYear();
}

function bindEvents() {
  els.tabs.forEach(btn => btn.addEventListener('click', () => switchGame(btn.dataset.game)));
  els.lever.addEventListener('click', spin);
  els.lever.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); spin(); } });
  els.copyBtn.addEventListener('click', copyNumbers);
  els.downloadBtn.addEventListener('click', downloadNumbers);
  els.clearHistory.addEventListener('click', clearHistory);
}

function switchGame(gameKey) {
  if (isSpinning) return;
  currentGame = gameKey;
  els.tabs.forEach(btn => {
    const active = btn.dataset.game === gameKey;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active);
  });
  currentNumbers = [];
  els.results.innerHTML = '';
  els.copyBtn.disabled = true;
  els.downloadBtn.disabled = true;
  renderBalls();
}

function renderBalls() {
  const game = GAMES[currentGame];
  els.container.innerHTML = '';
  for (let i = 0; i < game.count; i++) {
    const ball = document.createElement('div');
    ball.className = 'ball';
    ball.style.setProperty('--i', i);
    const color = game.colors[i % game.colors.length];
    ball.style.setProperty('--h', getHue(color));
    ball.style.setProperty('--s', getSaturation(color));
    ball.style.setProperty('--l', getLightness(color));
    ball.textContent = '?';
    els.container.appendChild(ball);
  }
}

function getHue(hex) { const rgb = hexToRgb(hex); return Math.round(rgbToHsl(rgb.r, rgb.g, rgb.b).h); }
function getSaturation(hex) { const rgb = hexToRgb(hex); return Math.round(rgbToHsl(rgb.r, rgb.g, rgb.b).s * 100) + '%'; }
function getLightness(hex) { const rgb = hexToRgb(hex); return Math.round(rgbToHsl(rgb.r, rgb.g, rgb.b).l * 100) + '%'; }
function hexToRgb(hex) { const c = hex.replace('#',''); const n = parseInt(c,16); return { r: (n>>16)&255, g: (n>>8)&255, b: n&255 }; }
function rgbToHsl(r,g,b) { r/=255; g/=255; b/=255; const max=Math.max(r,g,b), min=Math.min(r,g,b); let h,s,l=(max+min)/2; if(max===min){h=s=0}else{const d=max-min; s=l>0.5?d/(2-max-min):d/(max+min); switch(max){case r:h=(g-b)/d+(g<b?6:0);break;case g:h=(b-r)/d+2;break;case b:h=(r-g)/d+4;break}h/=6} return {h:h*360,s,l}; }

async function spin() {
  if (isSpinning) return;
  isSpinning = true;
  els.lever.classList.add('disabled');
  els.lever.setAttribute('aria-pressed', 'true');
  els.container.classList.add('spinning');
  els.results.innerHTML = '';
  els.copyBtn.disabled = true;
  els.downloadBtn.disabled = true;

  const balls = els.container.querySelectorAll('.ball');
  balls.forEach(b => b.classList.add('spinning'));

  try {
    await fetchEntropy();
  } catch { /* fallback to local random */ }

  await new Promise(r => setTimeout(r, 1800));

  currentNumbers = generateNumbers(currentGame);
  balls.forEach((ball, i) => {
    ball.classList.remove('spinning');
    ball.textContent = String(currentNumbers[i]?.value ?? currentNumbers[i]).padStart(2, '0');
  });
  els.container.classList.remove('spinning');

  await new Promise(r => setTimeout(r, 600));
  renderResults();
  saveToHistory();
  renderHistory();
  els.copyBtn.disabled = false;
  els.downloadBtn.disabled = false;
  showToast('Sayılarınız hazır! 🍀');

  isSpinning = false;
  els.lever.classList.remove('disabled');
  els.lever.setAttribute('aria-pressed', 'false');
}

async function fetchEntropy() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch('https://api.github.com/events', { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) throw new Error('Network');
    const data = await res.json();
    const seed = data.length + JSON.stringify(data).length;
    Math.seed = (Math.seed || 0) + seed;
  } catch {
    Math.seed = (Math.seed || 0) + Date.now() + Math.random() * 1e6;
  } finally {
    clearTimeout(timeout);
  }
}

function generateNumbers(gameKey) {
  const game = GAMES[gameKey];
  const pool = Array.from({ length: game.max - game.min + 1 }, (_, i) => i + game.min);
  const nums = [];
  for (let i = 0; i < game.count; i++) {
    const idx = pseudoRandom(pool.length);
    nums.push(pool.splice(idx, 1)[0]);
  }
  nums.sort((a, b) => a - b);
  if (game.bonus) {
    const bonus = pseudoRandom(game.bonus.max - game.bonus.min + 1) + game.bonus.min;
    nums.push({ value: bonus, bonus: true, color: game.bonus.color });
  }
  return nums;
}

function pseudoRandom(max) {
  Math.seed = (Math.seed * 1664525 + 1013904223) >>> 0;
  return (Math.seed / 0x100000000) * max | 0;
}

function renderResults() {
  const game = GAMES[currentGame];
  els.results.innerHTML = '';
  currentNumbers.forEach((num, i) => {
    const chip = document.createElement('span');
    chip.className = 'result-chip';
    chip.style.animationDelay = `${i * 0.05}s`;
    if (typeof num === 'object' && num.bonus) {
      chip.textContent = `+${String(num.value).padStart(2, '0')}`;
      chip.style.background = `linear-gradient(135deg, ${num.color}, #c03950)`;
      chip.style.color = '#fff';
      chip.style.borderColor = num.color;
    } else {
      chip.textContent = String(num).padStart(2, '0');
    }
    els.results.appendChild(chip);
  });
}

function copyNumbers() {
  const text = currentNumbers.map(n => typeof n === 'object' ? `+${String(n.value).padStart(2,'0')}` : String(n).padStart(2,'0')).join(' - ');
  navigator.clipboard.writeText(text).then(() => showToast('Kopyalandı! ✓'), () => showToast('Kopyalama başarısız', true));
}

function downloadNumbers() {
  const game = GAMES[currentGame];
  const date = new Date().toLocaleString('tr-TR');
  const nums = currentNumbers.map(n => typeof n === 'object' ? `+${String(n.value).padStart(2,'0')}` : String(n).padStart(2,'0')).join(' - ');
  const content = `${game.name} - ${date}\nSayılar: ${nums}\n\nŞanslı Sayı Üretici`;
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${game.name.toLowerCase().replace(' ', '_')}_${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('İndirildi! 📄');
}

function saveToHistory() {
  const entry = {
    game: currentGame,
    numbers: currentNumbers,
    timestamp: Date.now()
  };
  history.unshift(entry);
  if (history.length > 50) history.pop();
  localStorage.setItem('luckyNumbersHistory', JSON.stringify(history));
}

function loadHistory() {
  try {
    const data = localStorage.getItem('luckyNumbersHistory');
    history = data ? JSON.parse(data) : [];
  } catch { history = []; }
}

function renderHistory() {
  els.historyList.innerHTML = '';
  if (history.length === 0) {
    els.historyList.innerHTML = '<div class="history-empty">Henüz çekim yok. Kolu çekin! 🎰</div>';
    return;
  }
  history.forEach(entry => {
    const game = GAMES[entry.game];
    const item = document.createElement('div');
    item.className = 'history-item';
    const nums = entry.numbers.map(n => typeof n === 'object' ? `+${String(n.value).padStart(2,'0')}` : String(n).padStart(2,'0')).join(' - ');
    const time = new Date(entry.timestamp).toLocaleString('tr-TR', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
    item.innerHTML = `
      <div class="history-info">
        <span class="history-game">${game.name}</span>
        <span class="history-numbers">${nums}</span>
      </div>
      <span class="history-time">${time}</span>
    `;
    els.historyList.appendChild(item);
  });
}

function clearHistory() {
  history = [];
  localStorage.removeItem('luckyNumbersHistory');
  renderHistory();
  showToast('Geçmiş temizlendi 🗑️');
}

function showToast(msg, isError = false) {
  els.toast.textContent = msg;
  els.toast.className = 'toast' + (isError ? ' error' : '');
  els.toast.classList.add('show');
  setTimeout(() => els.toast.classList.remove('show'), 2500);
}

function setYear() {
  const y = new Date().getFullYear();
  const el = document.createElement('div');
  el.style.cssText = 'text-align:center;padding:1rem;color:var(--muted);font-size:0.75rem';
  el.textContent = `© ${y} Şanslı Sayı Üretici — Keyifli çekimler!`;
  document.body.appendChild(el);
}

init();
