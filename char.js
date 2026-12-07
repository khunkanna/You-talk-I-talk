// ตัวละครเอนิเมะตรงกลาง: ท่าทางเปลี่ยนตามคำที่พูด (ไทย/จีน/ญี่ปุ่น/อังกฤษ)
const Char = (() => {
  const mk = c => `
<svg id="char-svg" viewBox="0 0 140 130" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="70" cy="124" rx="34" ry="5" fill="rgba(0,0,0,.35)"/>
  <g id="chair" opacity="0"><rect x="46" y="96" width="48" height="6" rx="3" fill="#b5651d"/><rect x="50" y="102" width="5" height="22" fill="#8a4b12"/><rect x="85" y="102" width="5" height="22" fill="#8a4b12"/></g>
  <g id="c-all">
    <!-- ขา -->
    <g class="j" id="legL" style="transform-origin:62px 90px"><g class="in leg"><rect x="58" y="88" width="8" height="26" rx="4" fill="${c.leg}"/><ellipse cx="62" cy="115" rx="7" ry="4" fill="#fff"/></g></g>
    <g class="j" id="legR" style="transform-origin:78px 90px"><g class="in leg r"><rect x="74" y="88" width="8" height="26" rx="4" fill="${c.leg}"/><ellipse cx="78" cy="115" rx="7" ry="4" fill="#fff"/></g></g>
    <g class="j" id="body" style="transform-origin:70px 90px">
      <!-- ลำตัว -->
      <rect x="56" y="64" width="28" height="30" rx="9" fill="${c.top}"/>
      ${c.skirt}
      <path d="M62 64 L70 76 L78 64 Z" fill="#fff"/><path d="M70 76 L65 86 L70 83 L75 86 Z" fill="${c.rib}"/>
      <!-- แขน -->
      <g class="j" id="armL" style="transform-origin:57px 68px"><g class="in arm"><rect x="52" y="66" width="8" height="24" rx="4" fill="${c.top}"/><circle cx="56" cy="91" r="5" fill="#ffe0c2"/></g></g>
      <g class="j" id="armR" style="transform-origin:83px 68px"><g class="in arm r"><rect x="80" y="66" width="8" height="24" rx="4" fill="${c.top}"/><circle cx="84" cy="91" r="5" fill="#ffe0c2"/></g></g>
      <!-- หัว -->
      <g class="j" id="head" style="transform-origin:70px 62px">
        <g class="in headin">
          ${c.back}
          <path d="M44 44 Q44 14 70 14 Q96 14 96 44 L96 52 L44 52 Z" fill="${c.hair}"/>
          <ellipse cx="70" cy="44" rx="24" ry="22" fill="#ffe0c2"/>
          <path d="M45 40 Q46 16 70 16 Q94 16 95 40 Q86 26 70 28 Q54 26 45 40 Z" fill="${c.hair}"/>
          <path d="M56 28 Q62 40 52 44 Q54 34 56 28 Z M84 28 Q78 40 88 44 Q86 34 84 28 Z" fill="${c.hair}"/>
          ${c.front}
          <g id="eyes" class="blink"><ellipse cx="60" cy="46" rx="4.2" ry="6" fill="#222"/><ellipse cx="80" cy="46" rx="4.2" ry="6" fill="#222"/>
            <circle cx="61.5" cy="43.5" r="1.8" fill="#fff"/><circle cx="81.5" cy="43.5" r="1.8" fill="#fff"/></g>
          <g id="eyes2" opacity="0" fill="none" stroke="#222" stroke-width="2.2" stroke-linecap="round"><path d="M55 47 Q60 41 65 47"/><path d="M75 47 Q80 41 85 47"/></g>
          <ellipse cx="53" cy="54" rx="4.5" ry="2.6" fill="#ff9aa8" opacity=".6"/><ellipse cx="87" cy="54" rx="4.5" ry="2.6" fill="#ff9aa8" opacity=".6"/>
          <ellipse id="mouth" cx="70" cy="58" rx="3.2" ry="1.6" fill="#c0392b" style="transform-origin:70px 58px"/>
        </g>
      </g>
    </g>
  </g>
  <text id="prop" x="104" y="34" font-size="26" text-anchor="middle">💬</text>
</svg>`;

  const SK = {
    boy: { top: '#3b4cca', leg: '#2b2f6b', hair: '#3a2a5e', rib: '#e63946', back: '', front: '', skirt: '' },
    girl: { top: '#e0568a', leg: '#ffe0c2', hair: '#7a3b6e', rib: '#fff', skirt: '<path d="M52 84 L88 84 L96 102 L44 102 Z" fill="#a8325f"/>',
      back: '<ellipse cx="42" cy="56" rx="8" ry="20" fill="#7a3b6e" transform="rotate(12 42 56)"/><ellipse cx="98" cy="56" rx="8" ry="20" fill="#7a3b6e" transform="rotate(-12 98 56)"/>',
      front: '<path d="M70 17 L58 9 L58 24 Z M70 17 L82 9 L82 24 Z" fill="#ffd45a"/><circle cx="70" cy="17" r="3.5" fill="#e63946"/>' },
  };
  let skin = localStorage.getItem('char') || 'boy';

  // ค่ามุม: aL/aR = แขน, lL/lR = ขา, rot = เอนตัว, dy = ลดตัว, h = เอียงหัว
  // (แขนซ้าย +มุมคือเหวี่ยงออกด้านซ้าย / แขนขวา -มุมคือเหวี่ยงออกด้านขวา)
  const P = {
    stand:  { aL: 8, aR: -8, lL: 3, lR: -3 },
    wave:   { aL: 8, aR: -150, lL: 3, lR: -3, wag: 'armR', prop: '👋', eyes: 'happy' },
    bow:    { aL: 5, aR: -5, rot: 38, lL: 0, lR: 0 },
    thanks: { aL: 40, aR: -40, rot: 30, prop: '🙏', eyes: 'happy' },
    sorry:  { aL: 20, aR: -20, rot: 50, prop: '🙇', eyes: 'happy' },
    sit:    { aL: 25, aR: -25, lL: 78, lR: -78, dy: 14, chair: 1, prop: '🪑' },
    eat:    { aL: 10, aR: -152, lL: 3, lR: -3, wag: 'armR', prop: '🍜', eyes: 'happy' },
    drink:  { aL: 10, aR: -152, lL: 3, lR: -3, prop: '🥤', h: -8 },
    run:    { aL: 40, aR: -40, rot: 10, run: 1, prop: '💨' },
    go:     { aL: 25, aR: -25, run: 'walk', prop: '🚕' },
    point:  { aL: 8, aR: -92, lL: 3, lR: -3, prop: '📍' },
    help:   { aL: 165, aR: -165, lL: 10, lR: -10, wag: 'both', prop: '🆘' },
    think:  { aL: 8, aR: -150, h: 12, prop: '❓' },
    heart:  { aL: 160, aR: -160, lL: 3, lR: -3, prop: '❤️', eyes: 'happy' },
    sleep:  { aL: 25, aR: -25, lL: 78, lR: -78, dy: 14, chair: 1, h: 25, prop: '💤', eyes: 'happy' },
    money:  { aL: 8, aR: -100, lL: 3, lR: -3, prop: '💰' },
    photo:  { aL: 8, aR: -150, h: -6, prop: '📸' },
    yes:    { aL: 8, aR: -158, lL: 3, lR: -3, prop: '👍', eyes: 'happy' },
    no:     { aL: 70, aR: -70, h: 0, shake: 1, prop: '❌' },
    guard:  { aL: 150, aR: -150, lL: 12, lR: -12, act: 'punch' },
    dance:  { aL: 140, aR: -60, lL: 8, lR: -8, act: 'dance', eyes: 'happy' },
    kick:   { aL: 40, aR: -40, lL: 3, lR: -3, act: 'kick' },
    swim:   { aL: 90, aR: -90, lL: 3, lR: -3, act: 'swim' },
    lift:   { aL: 110, aR: -110, lL: 10, lR: -10, act: 'lift' },
    type:   { aL: -35, aR: 35, lL: 3, lR: -3, act: 'type', h: 8 },
    read:   { aL: -35, aR: 35, lL: 3, lR: -3, h: 22 },
    call:   { aL: 8, aR: -152, h: -8 },
    cold:   { aL: -45, aR: 45, act: 'shiver' },
    hop:    { aL: 130, aR: -130, lL: 6, lR: -6, act: 'hop', eyes: 'happy' },
    sad:    { aL: 8, aR: -8, rot: 10, h: 18 },
  };

  // คำสำคัญ (ไทย/中文/日本語/English) เรียงตามลำดับความสำคัญ
  const K = [
    ['sit',    /นั่ง|坐|座って|座る|すわ|\bsit\b/i],
    ['sleep',  /นอน|ง่วง|睡|寝|眠|sleep|tired/i],
    ['help',   /ช่วย|救命|助けて|help|ตำรวจ|police|警察|หมอ|doctor|医|แพ้|allerg|过敏|アレルギー|ฉุกเฉิน/i],
    ['sorry',  /ขอโทษ|对不起|ごめん|すみません|sorry/i],
    ['thanks', /ขอบคุณ|谢谢|ありがとう|thank/i],
    ['wave',   /สวัสดี|ลาก่อน|你好|再见|こんにちは|さようなら|hello|\bhi\b|goodbye|bye/i],
    ['heart',  /รัก|ยินดีที่ได้รู้จัก|爱|愛|很高兴|はじめまして|\blove\b|nice to meet/i],
    ['photo',  /ถ่ายรูป|拍照|写真|photo|picture/i],
    ['money',  /ราคา|เท่าไหร่|เก็บเงิน|จ่าย|บัตร|ลด|钱|买单|刷卡|便宜|いくら|会計|カード|安く|how much|price|bill|pay|card|discount/i],
    ['eat',    /หิว|กิน|ข้าว|อาหาร|เมนู|อร่อย|เผ็ด|吃|饿|饭|菜单|好吃|辣|食べ|お腹|ご飯|メニュー|おいしい|辛|hungry|\beat\b|\beating\b|food|menu|delicious|spicy/i],
    ['drink',  /น้ำ|ดื่ม|กาแฟ|喝|水|咖啡|飲|お水|コーヒー|water|drink|coffee|tea/i],
    ['run',    /วิ่ง|跑|走って|走る|\brun\b|\bhurry\b|รีบ/i],
    ['go',     /สนามบิน|แท็กซี่|รถไฟ|เดิน|机场|出租|地铁|走路|空港|タクシー|地下鉄|歩|airport|taxi|subway|walk/i],
    ['point',  /ที่ไหน|อยู่ไหน|ไกล|在哪|远|どこ|遠い|where|far/i],
    ['no',     /ไม่เข้าใจ|ไม่ใช่|不明白|不是|わかりません|違|don'?t understand|\bno\b/i],
    ['think',  /\?|？|ไหม|หรือเปล่า|吗|ですか|\bwhat\b|\bwhy\b|\bhow\b/i],
    ['yes',    /ได้|ตกลง|ใช่|好的|可以|是的|はい|いいです|\bok\b|\bokay\b|\byes\b|\bsure\b|โอเค|ตกลง|ไม่เป็นไร|オーケー|オッケー|了解|没问题|没关系|大丈夫/i],
    ['stand',  /ยืน|站|立って|立つ|stand/i],
  ];

  // ---------- ฉากสั้นหลายจังหวะ (ตัวละครเดิน + ของประกอบเคลื่อนที่) ----------
  // actor: x=ตำแหน่ง% dur=ms pose o=ความโปร่ง | props[id]: e=อิโมจิ x=% y=px s=ขนาด f=กลับซ้ายขวา r=หมุน o=ความโปร่ง dur=ms
  const S = [
    { name: 'taxi', re: /แท็กซี่|รถแท็กซี่|出租|打车|タクシー|taxi|cab\b/i, end: 6400, steps: [
      { at: 0, actor: { x: 16, dur: 0, pose: 'stand' }, props: { tx: { e: '🚕', x: 122, y: 88, s: 1.6, dur: 0 } } },
      { at: 100, actor: { pose: 'wave' }, props: { tx: { x: 56, dur: 2000 } } },
      { at: 2500, actor: { x: 50, dur: 900, pose: 'go' } },
      { at: 3500, actor: { o: 0, pose: 'stand' } },
      { at: 3900, props: { tx: { x: -25, dur: 2100 } } } ] },
    { name: 'plane', re: /เครื่องบิน|ขึ้นเครื่อง|สนามบิน|飞机|登机|机场|飛行機|搭乗|空港|plane|flight|board|airport/i, end: 8200, steps: [
      { at: 0, actor: { x: 10, dur: 0, pose: 'go' }, props: {
        c1: { e: '☁️', x: 28, y: 26, s: 1, dur: 0 }, c2: { e: '☁️', x: 88, y: 40, s: .8, dur: 0 },
        bag: { e: '🧳', x: 10, y: 92, s: 1, dur: 0 }, pl: { e: '✈️', x: 118, y: 24, s: 1.8, f: -1, r: 45, dur: 0 } } },
      { at: 100, actor: { x: 36, dur: 2400 }, props: { bag: { x: 36, dur: 2400 }, pl: { x: 76, y: 84, dur: 2500 } } },
      { at: 2800, actor: { pose: 'wave' } },
      { at: 3600, actor: { x: 70, dur: 1500, pose: 'go' }, props: { bag: { x: 70, dur: 1500 } } },
      { at: 5200, actor: { o: 0, pose: 'stand' }, props: { bag: { o: 0, dur: 300 } } },
      { at: 5600, props: { pl: { x: 125, y: -15, f: 1, r: 0, dur: 2400 } } } ] },
    { name: 'train', re: /รถไฟ|รถไฟฟ้า|ใต้ดิน|火车|地铁|电车|電車|地下鉄|\btrains?\b|subway|metro/i, end: 7600, steps: [
      { at: 0, actor: { x: 10, dur: 0, pose: 'go' }, props: { tr: { e: '🚆', x: 125, y: 84, s: 2.2, dur: 0 } } },
      { at: 100, actor: { x: 40, dur: 2000 }, props: { tr: { x: 72, dur: 2200 } } },
      { at: 2500, actor: { x: 68, dur: 1200 } },
      { at: 3800, actor: { o: 0, pose: 'stand' } },
      { at: 4300, props: { tr: { x: -30, dur: 2400 } } } ] },
    { name: 'hotel', re: /โรงแรม|ที่พัก|酒店|宾馆|ホテル|\bhotel\b|check.?in/i, end: 7000, steps: [
      { at: 0, actor: { x: 8, dur: 0, pose: 'go' }, props: { ht: { e: '🏨', x: 78, y: 68, s: 2.8, o: 0, dur: 0 } } },
      { at: 100, actor: { x: 56, dur: 2600 }, props: { ht: { o: 1, dur: 800 } } },
      { at: 2900, actor: { pose: 'wave' } },
      { at: 3800, actor: { o: 0, pose: 'stand' } },
      { at: 4200, props: { key: { e: '🔑', x: 78, y: 30, s: .2, dur: 0 } } },
      { at: 4300, props: { key: { s: 1.4, r: 20, dur: 700 } } } ] },
    { name: 'hospital', re: /โรงพยาบาล|ฉุกเฉิน|ป่วย|เจ็บ|医院|救护车|生病|病院|救急車|hospital|ambulance|sick/i, end: 6000, steps: [
      { at: 0, actor: { x: 70, dur: 0, pose: 'help' }, props: { am: { e: '🚑', x: -20, y: 86, s: 1.7, f: -1, dur: 0 }, si: { e: '🚨', x: -20, y: 58, s: 1, dur: 0 } } },
      { at: 100, props: { am: { x: 34, dur: 2200 }, si: { x: 34, dur: 2200 } } },
      { at: 2800, actor: { pose: 'yes' }, props: { cr: { e: '❤️', x: 52, y: 40, s: 1.2, dur: 0 } } } ] },
    { name: 'temple', re: /วัด|ไหว้พระ|寺|庙|お寺|神社|temple|shrine/i, end: 7000, steps: [
      { at: 0, actor: { x: 8, dur: 0, pose: 'go' }, props: { tp: { e: '🛕', x: 78, y: 62, s: 3.2, o: 0, dur: 0 } } },
      { at: 100, actor: { x: 52, dur: 2800 }, props: { tp: { o: 1, dur: 800 } } },
      { at: 3000, actor: { pose: 'thanks' }, props: { sp: { e: '✨', x: 66, y: 40, s: 1.2, dur: 0 } } },
      { at: 4500, props: { sp: { y: 20, o: 0, dur: 1200 } } } ] },
    { name: 'shop', re: /ซื้อ|ช้อป|ร้านค้า|ตลาด|买|商店|购物|市场|買|ショッピング|shop|buy|store|market/i, end: 7000, steps: [
      { at: 0, actor: { x: 8, dur: 0, pose: 'go' }, props: { sh: { e: '🏪', x: 80, y: 66, s: 2.8, dur: 0 } } },
      { at: 100, actor: { x: 46, dur: 2400 } },
      { at: 2600, actor: { pose: 'money' }, props: { cn: { e: '💰', x: 52, y: 56, s: 1, dur: 0 } } },
      { at: 3000, props: { cn: { x: 78, y: 62, dur: 900 } } },
      { at: 4000, actor: { pose: 'yes' }, props: { cn: { o: 0, dur: 200 }, bg: { e: '🛍️', x: 36, y: 56, s: 1.3, dur: 0 } } } ] },
    { name: 'eat', re: /หิว|กิน|อาหาร|เมนู|อร่อย|ร้านอาหาร|吃|饿|饭|菜单|餐厅|好吃|食べ|お腹|ご飯|メニュー|おいしい|レストラン|hungry|\beat\b|\beating\b|food|\bmenu\b|delicious|restaurant|dinner|lunch/i, end: 7000, steps: [
      { at: 0, actor: { x: 40, dur: 0, pose: 'stand' }, props: { fd: { e: '🍜', x: 62, y: 90, s: .1, dur: 0 } } },
      { at: 150, actor: { pose: 'sit' }, props: { fd: { s: 1.7, dur: 500 } } },
      { at: 1500, actor: { pose: 'eat' } },
      { at: 3500, props: { hp: { e: '😋', x: 42, y: 26, s: 1.2, dur: 0 } } },
      { at: 3600, props: { hp: { y: 10, o: 0, dur: 1500 } } },
      { at: 4800, props: { fd: { s: 1.2, o: .3, dur: 600 } } } ] },
    { name: 'photo', re: /ถ่ายรูป|ถ่ายภาพ|拍照|照相|写真|photo|picture|selfie/i, end: 5200, steps: [
      { at: 0, actor: { x: 28, dur: 0, pose: 'photo' }, props: { lm: { e: '🏯', x: 74, y: 66, s: 3, dur: 0 }, fl: { e: '✨', x: 40, y: 40, s: 1.6, o: 0, dur: 0 } } },
      { at: 1000, props: { fl: { o: 1, dur: 80 } } }, { at: 1200, props: { fl: { o: 0, dur: 200 } } },
      { at: 2200, props: { fl: { o: 1, dur: 80 } } }, { at: 2400, props: { fl: { o: 0, dur: 200 } } } ] },
  ];

  let host, mouthTimer, timers = [], propEls = {}, curX = 50, dir = 1;
  const $ = id => host.querySelector('#' + id);
  const rot = (id, deg) => { $(id).style.transform = `rotate(${deg || 0}deg)`; };

  function pose(name) {
    const p = P[name] || P.stand;
    rot('armL', p.aL ?? 8); rot('armR', p.aR ?? -8);
    rot('legL', p.lL ?? 3); rot('legR', p.lR ?? -3);
    rot('body', p.rot); rot('head', p.h);
    $('c-all').style.transform = `translateY(${p.dy || 0}px)`;
    $('chair').setAttribute('opacity', p.chair ? 1 : 0);
    $('eyes').setAttribute('opacity', p.eyes ? 0 : 1);
    $('eyes2').setAttribute('opacity', p.eyes ? 1 : 0);
    const prop = $('prop');
    prop.textContent = p.prop || '💬';
    prop.classList.remove('pop'); void prop.getBoundingClientRect(); prop.classList.add('pop');
    const s = host.querySelector('#char-svg');
    s.dataset.run = p.run === 'walk' ? 'walk' : p.run ? 'run' : '';
    s.dataset.wag = p.wag || '';
    s.dataset.shake = p.shake ? '1' : '';
    s.dataset.act = p.act || '';
    host.dataset.pose = name;
  }

  function actorTo(a) {
    const el = $('actor');
    if (a.x != null) {
      if (a.x > curX) dir = 1; else if (a.x < curX) dir = -1;
      curX = a.x;
      el.style.transition = `left ${a.dur || 0}ms linear, opacity .35s`;
      el.style.left = `calc(${a.x}% - 54px)`;
    }
    if (a.o != null) el.style.opacity = a.o;
    host.querySelector('#char-svg').style.transform = `scaleX(${dir})`;
    if (a.pose) pose(a.pose);
  }

  function propTo(id, p) {
    const layer = $('props');
    let el = propEls[id];
    if (!el) {
      el = propEls[id] = document.createElement('span');
      el.className = 'pe'; el.textContent = p.e; el._st = { x: 50, y: 60, s: 1, f: 1, r: 0, o: 1 };
      layer.appendChild(el);
    }
    const st = Object.assign(el._st, p, { e: undefined });
    const d = p.dur ?? 600;
    el.style.transition = d ? `left ${d}ms ease-in-out, top ${d}ms ease-in-out, transform ${d}ms ease-in-out, opacity ${d}ms` : 'none';
    el.style.left = st.x + '%'; el.style.top = st.y + 'px'; el.style.opacity = st.o;
    el.style.transform = `translate(-50%,-50%) scale(${st.f * st.s},${st.s}) rotate(${st.r}deg)`;
    if (!d) void el.offsetWidth;
  }

  function clearScene() {
    timers.forEach(clearTimeout); timers = [];
    $('props').innerHTML = ''; propEls = {};
    host.dataset.scene = '';
  }

  function run(sc) {
    clearScene(); host.dataset.scene = sc.name;
    sc.steps.forEach(st => timers.push(setTimeout(() => {
      if (st.actor) actorTo(st.actor);
      for (const [id, p] of Object.entries(st.props || {})) propTo(id, p);
    }, st.at)));
    timers.push(setTimeout(() => {
      $('props').querySelectorAll('.pe').forEach(e => { e.style.transition = 'opacity .6s'; e.style.opacity = 0; });
      actorTo({ x: 50, dur: 800, o: 1, pose: 'stand' });
      timers.push(setTimeout(clearScene, 800));
    }, sc.end));
  }

  function react(text) {
    const sc = S.find(s => s.re.test(text));
    if (sc) { run(sc); return 'scene:' + sc.name; }
    const g = G.find(x => x.re.test(text));
    if (g) { run(genScene(g, text)); return 'gen:' + g.t + ':' + g.e; }
    clearScene(); dir = 1;
    actorTo({ x: 50, dur: 500, o: 1 });
    const hit = K.find(([, re]) => re.test(text));
    pose(hit ? hit[0] : 'stand');
    return hit ? hit[0] : 'stand';
  }

  function talk(on, ms) {
    const m = $('mouth');
    clearTimeout(mouthTimer);
    m.classList.toggle('talking', !!on);
    if (on && ms) mouthTimer = setTimeout(() => m.classList.remove('talking'), ms);
  }

  function mount(el) {
    host = el;
    el.innerHTML = `<div id="props"></div><div id="actor">${mk(SK[skin])}</div>`;
    $('actor').style.left = 'calc(50% - 54px)';
    pose('stand');
  }
  function setSkin(n) {
    skin = n; localStorage.setItem('char', n);
    const was = host.dataset.pose || 'stand';
    clearScene(); curX = 50; dir = 1; mount(host); pose(was);
    return skin;
  }
  const toggleSkin = () => setSkin(skin === 'boy' ? 'girl' : 'boy');
  return { mount, react, pose, talk, setSkin, toggleSkin, get skin() { return skin; } };
})();
