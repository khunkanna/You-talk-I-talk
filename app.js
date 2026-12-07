const LANGS = {
  th: { name: 'ไทย',      flag: '🇹🇭', bcp: 'th-TH', mm: 'th',    hint: 'พิมพ์หรือกดไมค์เพื่อพูด…' },
  zh: { name: '中文',      flag: '🇨🇳', bcp: 'zh-CN', mm: 'zh-CN', hint: '输入或按麦克风说话…' },
  ja: { name: '日本語',    flag: '🇯🇵', bcp: 'ja-JP', mm: 'ja',    hint: '入力するかマイクを押して話す…' },
  en: { name: 'English',  flag: '🇬🇧', bcp: 'en-US', mm: 'en',    hint: 'Type or tap the mic to talk…' },
};
const SIDES = ['top', 'bottom'];
const other = s => (s === 'top' ? 'bottom' : 'top');
let last = null;
const state = { top: 'zh', bottom: 'th', face: true };
const $ = (s, r = document) => r.querySelector(s);

// ---------- สร้างหน้าจอสองฝั่ง ----------
function buildPanel(side) {
  const el = $('#p-' + side);
  el.innerHTML = `
    <div class="scene"></div>
    <div class="ui">
      <div class="bar">
        <select class="lang">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v.flag} ${v.name}</option>`).join('')}</select>
        <button class="book">📖 สมุดวลี</button>
      </div>
      <div class="heard glass">
        <div class="emo">💬</div>
        <div class="big hint"></div>
        <div class="rom"></div>
      </div>
      <div class="spks"><button class="spk">🔊 พูดย้ำ</button><button class="spk slow">🐢 พูดช้าๆ</button></div>
      <div class="said"></div>
      <div class="input">
        <input type="text" enterkeyhint="send" autocomplete="off">
        <button class="mic" title="พูด">🎤</button>
        <button class="send">➤</button>
      </div>
    </div>`;
  $('.lang', el).value = state[side];
  $('.lang', el).onchange = e => { state[side] = e.target.value; refresh(side); if (wantOn && micSide === side) { stopRec(); startRec(); } };
  $('.book', el).onclick = () => openSheet(side);
  $('.send', el).onclick = () => sendText(side);
  $('.input input', el).onkeydown = e => { if (e.key === 'Enter') sendText(side); };
  $('.mic', el).onclick = () => listen(side);
  // ทั้งสองฝั่ง (คนพูด/คนฟัง) พูดย้ำประโยคแปลล่าสุดได้
  $('.spk', el).onclick = () => last && speak(last.text, last.lang);
  $('.spk.slow', el).onclick = () => last && speak(last.text, last.lang, .5);
  refresh(side);
}

function refresh(side) {
  const el = $('#p-' + side), L = LANGS[state[side]];
  $('.scene', el).innerHTML = SCENES[state[side]];
  const big = $('.big', el);
  if (big.classList.contains('hint')) big.textContent = L.hint;
  $('.input input', el).placeholder = L.hint;
}

// ---------- แปล ----------
const norm = s => s.toLowerCase().replace(/[\s.,!?！？。，、'’]/g, '');
function findPhrase(text, lang) {
  const n = norm(text);
  return PHRASES.find(p => norm(p[lang]) === n || (p.al?.[lang] || []).some(x => norm(x) === n));
}

async function translate(text, from, to) {
  const hit = findPhrase(text, from);
  if (hit) return { text: hit[to], py: to === 'zh' ? hit.py : '', emoji: hit.e, src: text };
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${LANGS[from].mm}|${LANGS[to].mm}`;
  const r = await fetch(url);
  const j = await r.json();
  const out = j?.responseData?.translatedText;
  if (!out) throw new Error('no result');
  return { text: out, py: '', emoji: guessEmoji(text + ' ' + out), src: text };
}

// เดาอิโมจิจากคำสำคัญ เพื่อให้มีภาพประกอบเคลื่อนไหว
const EMOJI_HINTS = [
  [/ข้าว|กิน|อาหาร|food|eat|吃|饭|食|ご飯/i, '🍚'], [/น้ำ|water|水/i, '💧'], [/กาแฟ|coffee|咖啡|コーヒー/i, '☕'],
  [/ห้องน้ำ|toilet|洗手间|トイレ/i, '🚻'], [/โรงแรม|hotel|酒店|ホテル/i, '🏨'], [/แท็กซี่|taxi|出租|タクシー/i, '🚕'],
  [/สนามบิน|airport|机场|空港/i, '✈️'], [/เงิน|ราคา|price|money|钱|円/i, '💰'], [/ตำรวจ|police|警察/i, '👮'],
  [/หมอ|โรงพยาบาล|doctor|hospital|医/i, '🏥'], [/ขอบคุณ|thank|谢|ありがとう/i, '🙏'], [/สวัสดี|hello|hi\b|你好|こんにちは/i, '👋'],
  [/รัก|love|爱|愛/i, '❤️'], [/ฝน|rain|雨/i, '🌧️'], [/ร้อน|hot|热/i, '🥵'], [/ช่วย|help|救/i, '🆘'],
];
const guessEmoji = t => (EMOJI_HINTS.find(([re]) => re.test(t)) || [0, '💬'])[1];

async function pinyin(text) {
  try {
    if (!window.pinyinPro) {
      await new Promise((ok, no) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/npm/pinyin-pro@3.19.6/dist/index.min.js';
        s.onload = ok; s.onerror = no; document.head.appendChild(s);
      });
    }
    return window.pinyinPro.pinyin(text);
  } catch { return ''; }
}

// ---------- ส่งข้อความ ----------
async function sendText(side, forced) {
  const el = $('#p-' + side), inp = $('.input input', el);
  const text = (forced ?? inp.value).trim();
  if (!text) return;
  inp.value = '';
  unlockSpeech();
  const to = other(side), tel = $('#p-' + to);
  $('.said', el).textContent = `${LANGS[state[side]].flag} ${text}`;
  const big = $('.big', tel);
  big.classList.remove('hint'); big.textContent = '…'; $('.rom', tel).textContent = '';
  try {
    const r = await translate(text, state[side], state[to]);
    show(to, r);
  } catch {
    big.textContent = '⚠️ ต้องต่อเน็ตเพื่อแปลประโยคใหม่ / need internet';
    $('.emo', tel).textContent = '📡';
  }
}

async function show(side, r) {
  const el = $('#p-' + side), emo = $('.emo', el);
  $('.big', el).textContent = r.text;
  last = { text: r.text, lang: state[side] };
  Char.react((r.src || '') + ' ' + r.text);
  emo.textContent = r.emoji; emo.className = 'emo'; void emo.offsetWidth; emo.className = 'emo go';
  $('.rom', el).textContent = r.py || '';
  speak(r.text, state[side]);
  if (!r.py && state[side] === 'zh') $('.rom', el).textContent = await pinyin(r.text);
}

// ---------- เสียง ----------
// ปลดล็อกเสียงภายในจังหวะที่ผู้ใช้กดปุ่ม (Safari/Chrome มือถือไม่ให้เล่นเสียงถ้าไม่มีการกดก่อน)
let unlocked = false;
function unlockSpeech() {
  if (unlocked || !('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(' '); u.volume = 0;
  speechSynthesis.speak(u); unlocked = true;
}
document.addEventListener('pointerdown', unlockSpeech, { once: true });

// ---------- เสียงพูด + ไมค์ต่อเนื่อง ----------
// ไมค์เปิดค้างจนกว่าจะกดปิด: ฟังจบแต่ละประโยค -> ส่งแปล -> ฟังต่อเอง
// ระหว่างที่แอปอ่านออกเสียง จะพักไมค์ชั่วคราว (กันไมค์ฟังเสียงตัวเอง) แล้วเปิดต่อให้
let rec = null, micSide = null, wantOn = false, speaking = false, restartT, resumeT;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

function setMicUI() {
  SIDES.forEach(s => {
    const el = $('#p-' + s), on = wantOn && micSide === s;
    $('.mic', el).classList.toggle('rec', on && !speaking);
    $('.mic', el).classList.toggle('wait', on && speaking);
    $('.mic', el).textContent = on ? '⏹' : '🎤';
    $('.input input', el).placeholder = on ? (speaking ? '🔈 …' : '🎧 กำลังฟัง… / Listening…') : LANGS[state[s]].hint;
  });
}

function speak(text, lang, rate = .9) {
  if (!('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel(); speechSynthesis.resume();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS[lang].bcp; u.rate = rate;
  const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(u.lang));
  if (v) u.voice = v;
  const done = () => {
    if (!speaking) return;
    speaking = false; clearTimeout(resumeT); Char.talk(false);
    if (wantOn) { setMicUI(); clearTimeout(restartT); restartT = setTimeout(startRec, 500); }
  };
  u.onstart = () => Char.talk(true, 8000);
  u.onend = u.onerror = done;
  speaking = true; stopRec(); setMicUI();
  Char.talk(true, 2500);
  // เผื่อบางเบราว์เซอร์ไม่ส่ง onend: เปิดไมค์ต่อเองตามความยาวประโยค
  clearTimeout(resumeT); resumeT = setTimeout(done, 2500 + text.length * 260 / rate);
  setTimeout(() => speechSynthesis.speak(u), 60); // กัน Chrome ทิ้งเสียงหลัง cancel()
}

function stopRec() {
  clearTimeout(restartT);
  if (rec) { const r = rec; rec = null; r.onend = r.onerror = r.onresult = null; try { r.abort(); } catch {} }
}

function startRec() {
  if (!wantOn || speaking || rec) return;
  const side = micSide, el = $('#p-' + side);
  rec = new SR(); rec.lang = LANGS[state[side]].bcp; rec.interimResults = true; rec.continuous = false;
  const mine = rec;
  rec.onresult = e => {
    const t = [...e.results].map(r => r[0].transcript).join('');
    $('.input input', el).value = t;
    if (e.results[e.results.length - 1].isFinal) sendText(side);
  };
  rec.onerror = e => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
      wantOn = false; $('.said', el).textContent = '⚠️ ยังไม่ได้อนุญาตไมโครโฟน — กดอนุญาตที่แถบที่อยู่เว็บ';
    } else if (e.error === 'audio-capture') {
      wantOn = false; $('.said', el).textContent = '⚠️ ไม่พบไมโครโฟน';
    } else if (e.error === 'network') {
      $('.said', el).textContent = '⚠️ การฟังเสียงต้องต่อเน็ต';
    }
    setMicUI();
  };
  rec.onend = () => {            // หมดเวลา/เงียบ -> เริ่มฟังใหม่เอง
    if (rec === mine) rec = null;
    if (wantOn) { clearTimeout(restartT); restartT = setTimeout(startRec, 300); }
    setMicUI();
  };
  try { rec.start(); } catch { rec = null; restartT = setTimeout(startRec, 600); }
  setMicUI();
}

function stopListen() { wantOn = false; micSide = null; stopRec(); setMicUI(); }

function listen(side) {
  const el = $('#p-' + side);
  if (!SR) { $('.said', el).textContent = '⚠️ เบราว์เซอร์นี้ไม่รองรับการฟังเสียง — ใช้ Chrome/Safari หรือพิมพ์แทน'; return; }
  unlockSpeech();
  if (wantOn && micSide === side) { stopListen(); return; }   // กดซ้ำ = ปิดไมค์
  stopRec(); micSide = side; wantOn = true; startRec();       // สลับฝั่งได้ทันที
}
document.addEventListener('visibilitychange', () => { if (document.hidden) stopListen(); });

// ---------- สมุดวลี + พจนานุกรม ----------
let sheetSide = 'bottom', sheetCat = 'all';
function openSheet(side) {
  sheetSide = side; $('#sheet').classList.remove('hidden');
  $('#sheet').classList.toggle('flip', false);
  renderCats(); renderList();
}
function renderCats() {
  const l = state[sheetSide];
  $('#cats').innerHTML = [['all', '✨', { th: 'ทั้งหมด', zh: '全部', ja: 'すべて', en: 'All' }], ...Object.entries(CATS).map(([k, v]) => [k, v.icon, v.name])]
    .map(([k, i, n]) => `<button class="cat ${k === sheetCat ? 'on' : ''}" data-k="${k}">${i} ${n[l]}</button>`).join('');
  $('#cats').querySelectorAll('.cat').forEach(b => b.onclick = () => { sheetCat = b.dataset.k; renderCats(); renderList(); });
}
function renderList() {
  const q = norm($('#q').value), me = state[sheetSide], you = state[other(sheetSide)];
  const rows = PHRASES.filter(p => (sheetCat === 'all' || p.c === sheetCat) &&
    (!q || Object.keys(LANGS).some(k => norm(p[k]).includes(q)) || norm(p.py).includes(q)));
  $('#list').innerHTML = rows.map((p, i) => `
    <button class="item" data-i="${PHRASES.indexOf(p)}">
      <span class="e">${p.e}</span>
      <span class="t"><b>${p[me]}</b><small>${p[you]}${you === 'zh' ? ' · ' + p.py : ''}</small></span>
      <span>🔊</span>
    </button>`).join('') || '<p style="padding:20px;color:#888">ไม่พบ / Not found</p>';
  $('#list').querySelectorAll('.item').forEach(b => b.onclick = () => {
    const p = PHRASES[b.dataset.i];
    $('#sheet').classList.add('hidden');
    $('.said', $('#p-' + sheetSide)).textContent = `${LANGS[me].flag} ${p[me]}`;
    show(other(sheetSide), { text: p[you], py: you === 'zh' ? p.py : '', emoji: p.e, src: p[me] });
  });
}
$('#q').oninput = renderList;
$('#sheet-close').onclick = () => $('#sheet').classList.add('hidden');
$('#sheet').onclick = e => { if (e.target.id === 'sheet') $('#sheet').classList.add('hidden'); };

// ---------- หันหน้าเข้าหากัน ----------
function applyFlip() { $('#p-top').classList.toggle('flip', state.face); }
$('#btn-char').onclick = () => Char.toggleSkin();
$('#btn-flip').onclick = () => { state.face = !state.face; applyFlip(); };

Char.mount($('#char'));
SIDES.forEach(buildPanel);
applyFlip();
speechSynthesis?.getVoices();
