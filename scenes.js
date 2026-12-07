// ฉากหลังเคลื่อนไหวของแต่ละประเทศ (SVG วาดด้วยโค้ด ไม่ต้องใช้ไฟล์ภาพ)
const SCENES = {
  // 🇹🇭 วัดไทยยามเย็น
  th: `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="thsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b2d8e"/><stop offset=".45" stop-color="#ff7a59"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8860b"/><stop offset=".5" stop-color="#ffe27a"/><stop offset="1" stop-color="#b8860b"/></linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#thsky)"/>
  <circle class="sun" cx="300" cy="150" r="34" fill="#fff3b0" opacity=".9"/>
  <g class="drift s"><ellipse cx="60" cy="70" rx="40" ry="10" fill="#fff" opacity=".35"/><ellipse cx="90" cy="62" rx="26" ry="8" fill="#fff" opacity=".35"/></g>
  <g class="drift"><ellipse cx="300" cy="40" rx="46" ry="10" fill="#fff" opacity=".3"/></g>
  <!-- เจดีย์ใหญ่ -->
  <g>
    <path d="M200 40 L203 80 L206 80 L209 110 Q232 140 244 232 L156 232 Q168 140 191 110 L194 80 L197 80 Z" fill="url(#gold)"/>
    <rect x="150" y="226" width="100" height="10" fill="#8a5a00"/>
    <path d="M200 20 L200 46" stroke="#ffe27a" stroke-width="2"/>
    <circle class="twinkle" cx="200" cy="18" r="3" fill="#fff"/>
  </g>
  <!-- วิหารซ้าย-ขวา หลังคาซ้อนชั้น -->
  <g fill="#c0392b" stroke="#ffd45a" stroke-width="1.5">
    <path d="M30 200 L80 168 L130 200 Z"/><path d="M42 218 L80 190 L118 218 Z"/>
    <path d="M270 200 L320 168 L370 200 Z"/><path d="M282 218 L320 190 L358 218 Z"/>
  </g>
  <g fill="#ffe27a"><path d="M80 168 L78 158 L84 164 Z"/><path d="M320 168 L318 158 L324 164 Z"/></g>
  <rect x="48" y="218" width="64" height="20" fill="#7a1f16"/><rect x="288" y="218" width="64" height="20" fill="#7a1f16"/>
  <rect x="0" y="236" width="400" height="64" fill="#2b1a2e"/>
  <g class="lantern"><circle cx="40" cy="120" r="7" fill="#ffd45a"/><circle cx="355" cy="95" r="6" fill="#ffb347"/><circle cx="120" cy="90" r="5" fill="#ffe27a"/></g>
  <g class="float"><circle cx="70" cy="260" r="5" fill="#ffd45a"/><circle cx="330" cy="270" r="4" fill="#ffb347"/><circle cx="200" cy="280" r="5" fill="#ffe27a"/></g>
</svg>`,

  // 🇨🇳 กำแพงเมืองจีน
  zh: `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="zhsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a90c2"/><stop offset="1" stop-color="#f3e6c8"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#zhsky)"/>
  <circle cx="70" cy="60" r="22" fill="#fff6d6" opacity=".9"/>
  <g class="drift"><ellipse cx="220" cy="55" rx="50" ry="11" fill="#fff" opacity=".6"/><ellipse cx="250" cy="46" rx="30" ry="9" fill="#fff" opacity=".6"/></g>
  <g class="drift s"><ellipse cx="90" cy="110" rx="36" ry="8" fill="#fff" opacity=".5"/></g>
  <path d="M0 190 L50 120 L95 170 L150 100 L210 175 L270 95 L330 165 L400 110 L400 300 L0 300 Z" fill="#7a9a8a" opacity=".75"/>
  <path d="M0 220 L60 160 L120 205 L190 140 L260 210 L330 150 L400 200 L400 300 L0 300 Z" fill="#4d7a5c"/>
  <!-- กำแพง -->
  <path d="M-10 262 Q60 245 110 215 T210 185 T310 145 T410 118" fill="none" stroke="#6e5a48" stroke-width="20" stroke-linecap="round"/>
  <path d="M-10 262 Q60 245 110 215 T210 185 T310 145 T410 118" fill="none" stroke="#b79b7d" stroke-width="14" stroke-linecap="round"/>
  <path d="M-10 255 Q60 238 110 208 T210 178 T310 138 T410 111" fill="none" stroke="#8f7557" stroke-width="3" stroke-dasharray="6 5"/>
  <g fill="#8f7557" stroke="#5a4636" stroke-width="1.5">
    <rect x="95" y="170" width="34" height="40"/><path d="M90 170 L112 152 L134 170 Z" fill="#a8432f"/>
    <rect x="285" y="96" width="34" height="42"/><path d="M280 96 L302 78 L324 96 Z" fill="#a8432f"/>
  </g>
  <rect x="0" y="268" width="400" height="32" fill="#2f4a38"/>
  <g class="swing"><line x1="30" y1="0" x2="30" y2="26" stroke="#5a4636"/><rect x="21" y="26" width="18" height="24" rx="8" fill="#d7263d"/><rect x="26" y="50" width="8" height="10" fill="#f4c542"/></g>
  <g class="swing s"><line x1="372" y1="0" x2="372" y2="34" stroke="#5a4636"/><rect x="362" y="34" width="20" height="26" rx="9" fill="#d7263d"/><rect x="367" y="60" width="10" height="10" fill="#f4c542"/></g>
</svg>`,

  // 🇯🇵 ฟูจิ + โทริอิ + ซากุระ
  ja: `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="jasky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb6c8"/><stop offset="1" stop-color="#fff0f3"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#jasky)"/>
  <circle cx="320" cy="60" r="26" fill="#e63946" opacity=".85"/>
  <path d="M40 250 L190 80 L340 250 Z" fill="#5b7db1"/><path d="M150 125 L190 80 L230 125 L212 118 L196 132 L180 118 Z" fill="#fff"/>
  <g class="drift s"><ellipse cx="100" cy="120" rx="44" ry="9" fill="#fff" opacity=".7"/></g>
  <rect x="0" y="245" width="400" height="55" fill="#3b5a3a"/>
  <g fill="#d62828"><rect x="110" y="170" width="10" height="85"/><rect x="190" y="170" width="10" height="85"/>
    <path d="M95 160 Q155 175 215 160 L218 172 Q155 186 92 172 Z"/><rect x="108" y="190" width="94" height="8"/></g>
  <g class="petals" fill="#ffc2d4">
    <circle cx="40" cy="-10" r="4"/><circle cx="120" cy="-30" r="3"/><circle cx="200" cy="-5" r="4"/>
    <circle cx="280" cy="-25" r="3"/><circle cx="350" cy="-10" r="4"/><circle cx="80" cy="-60" r="3"/><circle cx="240" cy="-70" r="4"/>
  </g>
</svg>`,

  // 🇬🇧 บิ๊กเบน
  en: `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
  <defs><linearGradient id="ensky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d7a99"/><stop offset="1" stop-color="#cfd9e3"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#ensky)"/>
  <g class="drift"><ellipse cx="90" cy="70" rx="60" ry="14" fill="#fff" opacity=".65"/><ellipse cx="130" cy="58" rx="36" ry="11" fill="#fff" opacity=".65"/></g>
  <g class="drift s"><ellipse cx="320" cy="100" rx="56" ry="12" fill="#fff" opacity=".55"/></g>
  <g fill="#9a8450" stroke="#6e5f38" stroke-width="2">
    <rect x="170" y="110" width="60" height="150"/><rect x="164" y="96" width="72" height="24"/>
    <path d="M170 96 L200 30 L230 96 Z" fill="#7d6b3c"/><rect x="198" y="14" width="4" height="20"/>
  </g>
  <circle cx="200" cy="146" r="19" fill="#fffbe6" stroke="#6e5f38" stroke-width="3"/>
  <line class="hand" x1="200" y1="146" x2="200" y2="132" stroke="#222" stroke-width="2"/><line x1="200" y1="146" x2="209" y2="148" stroke="#222" stroke-width="2"/>
  <rect x="0" y="258" width="400" height="42" fill="#3a4350"/>
  <g class="bus"><rect x="-70" y="262" width="56" height="22" rx="4" fill="#d62828"/><rect x="-64" y="266" width="12" height="8" fill="#cde7ff"/><rect x="-46" y="266" width="12" height="8" fill="#cde7ff"/><rect x="-28" y="266" width="12" height="8" fill="#cde7ff"/><circle cx="-56" cy="285" r="5" fill="#222"/><circle cx="-28" cy="285" r="5" fill="#222"/></g>
</svg>`,
};
