const TOTAL = 30;
const LEAVES = ['🍀','🍃','🌿'];
let score = 0, left = TOTAL, running = false, tick = null, mv = null;

const heart = document.getElementById('heart');
const ov    = document.getElementById('ov');
const ot    = document.getElementById('ot');
const os    = document.getElementById('os');
const sb    = document.getElementById('sb');
const tv    = document.getElementById('tv');
const sv    = document.getElementById('sv');
const bar   = document.getElementById('bar');
const arena = document.getElementById('arena');

function rnd() {
  const p = 36, w = arena.clientWidth, h = arena.clientHeight;
  return { x: p + Math.random() * (w - p * 2), y: p + Math.random() * (h - p * 2) };
}

function place() {
  const { x, y } = rnd();
  heart.style.left = x + 'px';
  heart.style.top  = y + 'px';
  heart.style.opacity = '1';
  heart.style.transform = 'translate(-50%, -50%)';
  heart.classList.remove('hit');
}

function updateBar() {
  const pct = (left / TOTAL) * 100;
  bar.style.width = pct + '%';
  bar.classList.remove('warn', 'danger');
  if (pct <= 25) bar.classList.add('danger');
  else if (pct <= 50) bar.classList.add('warn');
}

function spawnLeaves(x, y) {
  const count = 5 + Math.floor(Math.random() * 4); // 5~8개
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'leaf';
    el.textContent = LEAVES[Math.floor(Math.random() * LEAVES.length)];
    el.style.left = x + 'px';
    el.style.top  = y + 'px';
    const angle = (Math.random() * 360) * (Math.PI / 180);
    const dist  = 50 + Math.random() * 80;
    const dx    = Math.cos(angle) * dist;
    const dy    = Math.sin(angle) * dist + 40 + Math.random() * 40; // 아래로 자연스럽게
    const rot   = (Math.random() - .5) * 540 + 'deg';
    const dur   = (.5 + Math.random() * .5) + 's';
    el.style.setProperty('--dx', dx + 'px');
    el.style.setProperty('--dy', dy + 'px');
    el.style.setProperty('--rot', rot);
    el.style.setProperty('--dur', dur);
    el.style.marginLeft = '-9px';
    el.style.marginTop  = '-9px';
    arena.appendChild(el);
    setTimeout(() => el.remove(), 1100);
  }
}

function spawnRipple(x, y) {
  const el = document.createElement('div');
  el.className = 'ripple';
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  arena.appendChild(el);
  setTimeout(() => el.remove(), 450);
}

function spawnPop(x, y) {
  const el = document.createElement('span');
  el.className = 'pop';
  el.textContent = '+1';
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  arena.appendChild(el);
  setTimeout(() => el.remove(), 650);
}

function pulse(el) {
  el.classList.remove('pop');
  void el.offsetWidth;
  el.classList.add('pop');
}

function startGame() {
  score = 0; left = TOTAL; running = true;
  sv.textContent = '0';
  tv.textContent = TOTAL;
  bar.style.width = '100%';
  bar.classList.remove('warn', 'danger');
  ov.style.display = 'none';
  heart.style.display = 'block';
  place();
  updateBar();
  if (tick) clearInterval(tick);
  tick = setInterval(() => {
    left--;
    tv.textContent = left;
    updateBar();
    if (left <= 0) endGame();
  }, 1000);
}

function endGame() {
  running = false;
  clearInterval(tick);
  if (mv) clearTimeout(mv);
  heart.style.display = 'none';
  ot.textContent = '게임 종료! 🍀';
  os.textContent = '최종 점수: ' + score + '점';
  sb.textContent = '다시 하기';
  ov.style.display = 'flex';
}

heart.addEventListener('click', e => {
  if (!running) return;
  e.stopPropagation();
  const cx = parseFloat(heart.style.left);
  const cy = parseFloat(heart.style.top);
  score++;
  sv.textContent = score;
  pulse(sv);
  spawnLeaves(cx, cy);
  spawnRipple(cx, cy);
  spawnPop(cx, cy);
  heart.classList.add('hit');
  if (mv) clearTimeout(mv);
  mv = setTimeout(() => { if (running) place(); }, 155);
});

sb.addEventListener('click', startGame);