// หน้าแรก (splash) + คำอธิบายการใช้งานทีละขั้นตอน (tour)
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const KEY = 'yti_tour_done';

  // ---------- หน้าแรก ----------
  const splash = $('#splash');
  $('.sp-top', splash).innerHTML = SCENES.zh;
  $('.sp-bot', splash).innerHTML = SCENES.th;
  function enter() {
    if (typeof unlockSpeech === 'function') unlockSpeech();   // การกดครั้งนี้ปลดล็อกเสียงให้ด้วย
    splash.classList.add('out');
    setTimeout(() => { splash.remove(); if (!localStorage.getItem(KEY)) startTour(); }, 500);
  }
  $('#sp-start').onclick = enter;

  // ---------- คำอธิบายทีละขั้นตอน ----------
  const STEPS = [
    { el: '#p-bottom .lang', t: '1. เลือกภาษา', d: 'เลือกภาษาของคุณในช่องนี้ (ฝั่งล่าง) ส่วนฝั่งบนเป็นของคู่สนทนา เลือกภาษาของเขาได้ที่ฝั่งบนเช่นกัน ฉากหลังจะเปลี่ยนตามประเทศ' },
    { el: '#p-bottom .input input', t: '2. พิมพ์สิ่งที่อยากพูด', d: 'พิมพ์ประโยคลงในช่องนี้ แล้วกด Enter หรือปุ่ม ➤ เพื่อแปล' },
    { el: '#p-bottom .mic', t: '3. หรือกดไมค์เพื่อพูด', d: 'กดครั้งเดียว ไมค์จะเปิดค้างและฟังต่อเนื่อง ฟังจบแต่ละประโยคก็แปลให้เอง กดอีกครั้ง (⏹) เพื่อปิด' },
    { el: '#p-bottom .send', t: '4. กดส่ง', d: 'กด ➤ เพื่อแปลข้อความที่พิมพ์ไว้' },
    { el: '#p-top .heard', t: '5. คำแปลขึ้นที่ฝั่งตรงข้าม', d: 'คู่สนทนาจะเห็นคำแปลในกรอบนี้ (หันหน้าเข้าหาเขาให้อ่านได้ตรงหน้า) พร้อมภาพอิโมจิและพินอินของภาษาจีน และแอปจะอ่านออกเสียงให้ฟังทันที' },
    { el: '#p-bottom .spks', t: '6. พูดย้ำ / พูดช้าๆ', d: 'ถ้าอีกฝ่ายฟังไม่ทัน กด 🔊 เพื่อพูดซ้ำ หรือ 🐢 เพื่อพูดช้าลง ทั้งสองฝั่งกดได้' },
    { el: '#p-bottom .book', t: '7. สมุดวลีท่องเที่ยว', d: 'รวมประโยคที่ใช้บ่อย เช่น ทักทาย สั่งอาหาร เดินทาง ฉุกเฉิน ค้นหาได้ทุกภาษา แตะประโยคเดียวก็แปลและพูดให้เลย ใช้ได้แม้ไม่มีเน็ต' },
    { el: '#char', t: '8. ตัวละครทำท่าตามที่พูด', d: 'ตัวละครตรงกลางจะเดินและทำท่าตามเนื้อหา เช่น ไปขึ้นเครื่องบิน ไปซ้อมมวย กินข้าว กดปุ่ม "👤 สลับ" เพื่อเปลี่ยนเป็นตัวละครชายหรือหญิง', pad: 0 },
    { el: '#btn-flip', t: '9. หันหน้าเข้าหากัน', d: 'ปุ่มนี้กลับหัวฝั่งบนเพื่อให้อีกคนอ่านได้ตรงหน้า กดอีกครั้งเพื่อกลับเป็นแบบปกติ' },
    { el: '#btn-help', t: 'พร้อมแล้ว! 🎉', d: 'อยากดูคำอธิบายนี้อีก กดปุ่ม ❓ ได้ทุกเมื่อ เริ่มคุยกันได้เลย' },
  ];
  let i = 0, shade, hole, card;

  function startTour() {
    i = 0;
    if (!shade) {
      shade = document.createElement('div'); shade.id = 'tour';
      shade.innerHTML = '<div id="tour-hole"></div><div id="tour-card"></div>';
      document.body.appendChild(shade);
      hole = $('#tour-hole'); card = $('#tour-card');
      window.addEventListener('resize', () => shade.isConnected && show());
    }
    shade.style.display = 'block';
    show();
  }
  function endTour() {
    localStorage.setItem(KEY, '1');
    if (shade) shade.style.display = 'none';
  }
  function show() {
    const s = STEPS[i], t = $(s.el);
    const r = t.getBoundingClientRect(), pad = s.pad ?? 6;
    Object.assign(hole.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
    const last = i === STEPS.length - 1;
    card.innerHTML = `
      <div class="tc-step">ขั้นตอน ${i + 1} / ${STEPS.length}</div>
      <b>${s.t}</b><p>${s.d}</p>
      <div class="tc-btns">
        <button class="tc-skip">${last ? '' : 'ข้าม'}</button>
        ${i ? '<button class="tc-back">◀ ย้อน</button>' : ''}
        <button class="tc-next">${last ? 'เริ่มใช้งาน ✓' : 'ถัดไป ▶'}</button>
      </div>`;
    $('.tc-next', card).onclick = () => (last ? endTour() : (i++, show()));
    const back = $('.tc-back', card); if (back) back.onclick = () => { i--; show(); };
    $('.tc-skip', card).onclick = endTour;
    // วางการ์ดเหนือ/ใต้ตำแหน่งที่ไฮไลต์ ตามพื้นที่ที่เหลือ
    card.style.top = card.style.bottom = 'auto';
    if (r.top + r.height / 2 > innerHeight / 2) card.style.bottom = innerHeight - r.top + pad + 12 + 'px';
    else card.style.top = r.bottom + pad + 12 + 'px';
  }
  $('#btn-help').onclick = startTour;
})();
