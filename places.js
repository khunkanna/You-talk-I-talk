// ฉากสร้างอัตโนมัติ: คำสำคัญ (ไทย/中文/日本語/English) -> อิโมจิ + รูปแบบฉาก
// t: do = ทำกิจกรรมพร้อมของประกอบ | visit = เดินไปสถานที่ | ride = ขึ้นยานพาหนะ | show = สัตว์/สิ่งของเดินเข้ามา
// p = ท่าของตัวละคร (ดู P ใน char.js) | fx = เอฟเฟกต์ที่ปรากฏเป็นจังหวะ | pos = [x%, y, ขนาด]
const G = [
  // ---------- กีฬา / ออกกำลังกาย ----------
  { re: /มวย|นักมวย|拳击|打拳|泰拳|ボクシング|ムエタイ|boxing|muay|punch|sparring/i, e: '🥊', t: 'do', p: 'guard', fx: '💥' },
  { re: /ฟุตบอล|เตะบอล|足球|サッカー|football|soccer/i, e: '⚽', t: 'do', p: 'kick' },
  { re: /บาสเกตบอล|บาส|篮球|バスケ|basketball/i, e: '🏀', t: 'do', p: 'hop' },
  { re: /เทนนิส|แบดมินตัน|ปิงปอง|网球|羽毛球|乒乓|テニス|卓球|tennis|badminton|ping.?pong/i, e: '🎾', t: 'do', p: 'hop' },
  { re: /ว่ายน้ำ|游泳|水泳|泳ぎ|\bswim/i, e: '🏊', t: 'do', p: 'swim', pos: [70, 84, 2.2] },
  { re: /ฟิตเนส|ยิม|ออกกำลัง|เล่นเวท|健身|锻炼|运动|ジム|筋トレ|運動|gym|workout|exercise|fitness/i, e: '🏋️', t: 'do', p: 'lift' },
  { re: /โยคะ|瑜伽|ヨガ|yoga|meditat|นั่งสมาธิ|打坐/i, e: '🧘', t: 'do', p: 'sit' },
  { re: /เต้น|ดิสโก้|跳舞|ダンス|踊|dance|disco/i, e: '💃', t: 'do', p: 'dance' },
  { re: /ร้องเพลง|คาราโอเกะ|唱歌|カラオケ|歌う|\bsing\b|singing|karaoke/i, e: '🎤', t: 'do', p: 'dance' },
  { re: /ดนตรี|เพลง|คอนเสิร์ต|音乐|演唱会|音楽|コンサート|\bmusic\b|concert|\bsongs?\b/i, e: '🎵', t: 'do', p: 'dance' },
  { re: /ตกปลา|钓鱼|釣り|fishing/i, e: '🎣', t: 'do', p: 'yes' },
  { re: /แคมป์|เต็นท์|露营|キャンプ|camping|\btents?\b/i, e: '⛺', t: 'do', p: 'yes' },
  // ---------- กิจกรรมในชีวิตประจำวัน ----------
  { re: /อ่านหนังสือ|หนังสือ(?!เดินทาง)|เรียน|การบ้าน|สอบ|读书|学习|考试|勉強|試験|study|\bread\b|reading|\bbooks?\b|homework|\bexams?\b/i, e: '📚', t: 'do', p: 'read' },
  { re: /ทำงาน|ประชุม|ออฟฟิศ|คอมพิวเตอร์|工作|开会|办公室|电脑|仕事|会議|オフィス|\bwork\b|working|meeting|office|computer|laptop/i, e: '💻', t: 'do', p: 'type' },
  { re: /ทำอาหาร|ครัว|做饭|做菜|料理|キッチン|\bcook|kitchen|\bbake/i, e: '🍳', t: 'do', p: 'type' },
  { re: /อาบน้ำ|洗澡|淋浴|お風呂|シャワー|shower|\bbath/i, e: '🚿', t: 'do', p: 'hop' },
  { re: /ดูหนัง|โรงหนัง|หนัง(?!สือ)|电影|映画|movie|cinema|film/i, e: '🎬', t: 'do', p: 'sit' },
  { re: /เล่นเกม|เกม|游戏|ゲーム|game\b|gaming/i, e: '🎮', t: 'do', p: 'type' },
  { re: /นวด|สปา|按摩|マッサージ|スパ|massage|spa\b/i, e: '💆', t: 'do', p: 'sit' },
  { re: /เบียร์|เหล้า|เมา|啤酒|喝酒|干杯|ビール|乾杯|お酒|beer|wine|cheers|alcohol|drunk/i, e: '🍻', t: 'do', p: 'yes' },
  { re: /ปาร์ตี้|งานเลี้ยง|派对|聚会|パーティー|party/i, e: '🎉', t: 'do', p: 'dance' },
  { re: /วันเกิด|生日|誕生日|birthday/i, e: '🎂', t: 'do', p: 'yes' },
  { re: /กินยา|ซื้อยา|ยาแก้|药|薬|medicine|pharmacy|\bpills?\b/i, e: '💊', t: 'do', p: 'think' },
  { re: /โทรศัพท์|โทรหา|ไลน์|电话|打电话|微信|電話|call me|phone|text me/i, e: '📱', t: 'do', p: 'call' },
  { re: /ไวไฟ|อินเทอร์เน็ต|网络|ネット|wifi|wi-fi|internet/i, e: '📶', t: 'do', p: 'type' },
  { re: /พาสปอร์ต|วีซ่า|หนังสือเดินทาง|护照|签证|パスポート|ビザ|passport|\bvisa\b|immigration/i, e: '🛂', t: 'do', p: 'yes' },
  { re: /ตั๋ว|票|チケット|\bticket/i, e: '🎫', t: 'do', p: 'yes' },
  { re: /กระเป๋าเดินทาง|กระเป๋า|行李|荷物|luggage|baggage|suitcase/i, e: '🧳', t: 'do', p: 'yes' },
  { re: /ของขวัญ|ของฝาก|礼物|纪念品|プレゼント|お土産|gift|present|souvenir/i, e: '🎁', t: 'do', p: 'yes' },
  { re: /หลงทาง|แผนที่|迷路|地图|道に迷|lost\b|\bmap\b/i, e: '🗺️', t: 'do', p: 'think' },
  // ---------- อากาศ / เวลา (ไอคอนลอยเหนือหัว) ----------
  { re: /ฝน|ร่ม|下雨|雨|\brain|umbrella/i, e: '☔', t: 'do', p: 'stand', pos: [50, 14, 1.8] },
  { re: /ร้อน|热|暑い|\bhot\b/i, e: '🥵', t: 'do', p: 'hop', pos: [50, 14, 1.8] },
  { re: /หนาว|冷|寒い|\bcold\b|freez/i, e: '🥶', t: 'do', p: 'cold', pos: [50, 14, 1.8] },
  { re: /หิมะ|雪|snow/i, e: '⛄', t: 'do', p: 'cold', pos: [72, 66, 2.2] },
  { re: /แดดออก|แดด|天晴|晴天|日差し|sunny|sunshine/i, e: '☀️', t: 'do', p: 'hop', pos: [50, 14, 1.8] },
  { re: /ตอนเช้า|เช้านี้|早上|早安|おはよう|morning/i, e: '🌅', t: 'do', p: 'wave', pos: [72, 62, 2.4] },
  { re: /กลางคืน|ราตรีสวัสดิ์|ฝันดี|晚安|おやすみ|goodnight|good night/i, e: '🌙', t: 'do', p: 'sleep', pos: [72, 40, 2.2] },
  // ---------- อารมณ์ (ไอคอนลอยเหนือหัว) ----------
  { re: /ร้องไห้|น้ำตา|哭|泣|\bcry\b|crying|tears/i, e: '😭', t: 'do', p: 'sad', pos: [50, 14, 1.8] },
  { re: /หัวเราะ|ตลก|ขำ|笑|面白|laugh|funny|haha/i, e: '😂', t: 'do', p: 'hop', pos: [50, 14, 1.8] },
  { re: /โกรธ|โมโห|生气|愤怒|怒|angry|\bmad\b/i, e: '😡', t: 'do', p: 'no', pos: [50, 14, 1.8] },
  { re: /ตกใจ|ว้าว|吓|惊|驚|びっくり|surpris|shock|\bwow\b/i, e: '😱', t: 'do', p: 'hop', pos: [50, 14, 1.8] },
  { re: /คิดถึง|想念|想你|会いたい|\bmiss you|i miss/i, e: '🥺', t: 'do', p: 'sad', pos: [50, 14, 1.8] },
  { re: /ดีใจ|สนุก|มีความสุข|开心|高兴|快乐|嬉しい|楽しい|happy|\bfun\b|enjoy/i, e: '😄', t: 'do', p: 'hop', pos: [50, 14, 1.8] },
  { re: /เศร้า|เสียใจ|难过|伤心|悲しい|\bsad\b|upset/i, e: '😢', t: 'do', p: 'sad', pos: [50, 14, 1.8] },
  // ---------- สัตว์ ----------
  { re: /แมว|猫|ネコ|\bcats?\b|kitten/i, e: '🐱', t: 'show' },
  { re: /หมา|สุนัข|น้องหมา|狗|犬|\bdogs?\b|puppy/i, e: '🐶', t: 'show' },
  { re: /ช้าง|大象|ゾウ|elephant/i, e: '🐘', t: 'show' },
  // ---------- สถานที่ (เดินไปหา) ----------
  { re: /ห้องน้ำ|洗手间|厕所|トイレ|toilet|restroom|bathroom/i, e: '🚻', t: 'visit' },
  { re: /สถานทูต|大使馆|大使館|embassy|consulate/i, e: '🏛️', t: 'visit' },
  { re: /พิพิธภัณฑ์|博物馆|美术馆|博物館|美術館|museum|gallery/i, e: '🏛️', t: 'visit' },
  { re: /สถานีตำรวจ|警察局|派出所|交番|police station/i, e: '🚓', t: 'visit' },
  { re: /ห้างสรรพสินค้า|ห้าง|商场|购物中心|百货|デパート|モール|\bmall\b|department store/i, e: '🏬', t: 'visit' },
  { re: /ซูเปอร์มาร์เก็ต|เซเว่น|超市|便利店|スーパー|コンビニ|supermarket|7-?eleven|convenience/i, e: '🛒', t: 'visit' },
  { re: /ธนาคาร|ตู้เอทีเอ็ม|银行|取款|銀行|\bbank\b|\batm\b/i, e: '🏦', t: 'visit' },
  { re: /ไปรษณีย์|ส่งพัสดุ|邮局|邮寄|郵便局|post office/i, e: '📮', t: 'visit' },
  { re: /โรงเรียน|มหาวิทยาลัย|学校|大学|school|university|college/i, e: '🏫', t: 'visit' },
  { re: /สวนสนุก|游乐园|遊園地|amusement|theme park|disney/i, e: '🎡', t: 'visit' },
  { re: /สวนสัตว์|动物园|動物園|\bzoo\b/i, e: '🦁', t: 'visit' },
  { re: /สวนสาธารณะ|สวน|公园|公園|\bpark\b|garden/i, e: '🌳', t: 'visit' },
  { re: /ทะเล|ชายหาด|เกาะ|海边|沙滩|海|ビーチ|島|beach|\bsea\b|island/i, e: '🏖️', t: 'visit' },
  { re: /น้ำตก|瀑布|滝|waterfall/i, e: '🏞️', t: 'visit' },
  { re: /ภูเขา|เดินป่า|山|徒步|登山|mountain|hiking|\bhill\b/i, e: '⛰️', t: 'visit' },
  { re: /โบสถ์|教堂|教会|church/i, e: '⛪', t: 'visit' },
  { re: /มัสยิด|清真寺|mosque/i, e: '🕌', t: 'visit' },
  { re: /ปั๊มน้ำมัน|加油站|ガソリン|gas station|petrol/i, e: '⛽', t: 'visit' },
  { re: /ร้านกาแฟ|คาเฟ่|咖啡馆|咖啡店|カフェ|cafe|café|coffee shop/i, e: '☕', t: 'visit' },
  { re: /แต่งงาน|งานแต่ง|婚礼|结婚|結婚|wedding|\bmarry/i, e: '💒', t: 'visit' },
  { re: /หอไอเฟล|เอฟเฟล|东京塔|エッフェル|eiffel/i, e: '🗼', t: 'visit' },
  { re: /ฟูจิ|富士山|fuji/i, e: '🗻', t: 'visit' },
  { re: /กำแพงเมืองจีน|长城|万里の長城|great wall/i, e: '🏯', t: 'visit' },
  { re: /กลับบ้าน|บ้าน|回家|在家|我家|帰る|\bhome\b|\bhouse\b/i, e: '🏠', t: 'visit' },
  // ---------- ยานพาหนะ ----------
  { re: /ตุ๊กตุ๊ก|嘟嘟车|tuk.?tuk/i, e: '🛺', t: 'ride' },
  { re: /รถเมล์|รถบัส|公交|巴士|バス|\bbus\b/i, e: '🚌', t: 'ride' },
  { re: /จักรยาน|自行车|自転車|\bbike\b|bicycle|cycling/i, e: '🚲', t: 'ride' },
  { re: /มอเตอร์ไซค์|摩托|バイク|motorbike|scooter|motorcycle/i, e: '🛵', t: 'ride' },
  { re: /เรือ|轮船|船|フェリー|ボート|\bboat\b|ferry|\bship\b|cruise/i, e: '🚢', t: 'ride' },
  { re: /ขับรถ|เช่ารถ|รถยนต์|开车|租车|汽车|運転|レンタカー|\bdrive\b|driving|rent a car|\bcar\b/i, e: '🚗', t: 'ride' },
];

const FRIEND = /กับฉัน|ไปด้วย|ด้วยกัน|ไปกับ|一起|一緒に|with me|together|with you|join|come along/i;

function genScene(g, text) {
  const fr = FRIEND.test(text);
  const friend = (x, extra = {}) => ({ fr: Object.assign({ e: '🙋', x, y: 88, s: 1.4 }, extra) });
  if (g.t === 'do') {
    const [px, py, ps] = g.pos || [74, 64, 2.3];
    const steps = [
      { at: 0, actor: { x: 40, dur: 0, pose: 'stand' }, props: Object.assign({ it: { e: g.e, x: px, y: py, s: .1, dur: 0 } }, fr ? friend(16, { dur: 0 }) : {}) },
      { at: 150, actor: { pose: g.p || 'stand' }, props: { it: { s: ps, dur: 600 } } },
      { at: 1300, props: { sp: { e: '✨', x: 40, y: 26, s: 1, dur: 0 } } },
      { at: 1400, props: { sp: { y: 8, o: 0, dur: 1400 } } },
    ];
    if (fr) steps.push({ at: 1500, props: { fr: { y: 78, dur: 250 } } }, { at: 1750, props: { fr: { y: 88, dur: 250 } } },
      { at: 3000, props: { fr: { y: 78, dur: 250 } } }, { at: 3250, props: { fr: { y: 88, dur: 250 } } });
    if (g.fx) [1000, 1800, 2600, 3400, 4200].forEach(t => steps.push(
      { at: t, props: { fx: { e: g.fx, x: px - 14, y: py - 8, s: 1.7, o: 1, dur: 0 } } },
      { at: t + 300, props: { fx: { o: 0, dur: 250 } } }));
    return { name: 'g-do', end: 6000, steps };
  }
  if (g.t === 'visit') {
    return { name: 'g-visit', end: 7000, steps: [
      { at: 0, actor: { x: 8, dur: 0, pose: 'go' }, props: Object.assign({ pl: { e: g.e, x: 80, y: 64, s: 3, o: 0, dur: 0 } }, fr ? friend(0, { dur: 0 }) : {}) },
      { at: 100, actor: { x: 52, dur: 2700 }, props: Object.assign({ pl: { o: 1, dur: 900 } }, fr ? { fr: { x: 38, dur: 2700 } } : {}) },
      { at: 2900, actor: { pose: 'wave' } },
      { at: 3900, actor: { x: 76, dur: 900, pose: 'go' }, props: fr ? { fr: { x: 70, dur: 900 } } : {} },
      { at: 4900, actor: { o: 0, pose: 'stand' }, props: fr ? { fr: { o: 0, dur: 300 } } : {} },
      { at: 5100, props: { sp: { e: '✨', x: 80, y: 30, s: 1.2, dur: 0 } } } ] };
  }
  if (g.t === 'ride') {
    return { name: 'g-ride', end: 6400, steps: [
      { at: 0, actor: { x: 16, dur: 0, pose: 'stand' }, props: { vh: { e: g.e, x: 122, y: 88, s: 1.6, dur: 0 } } },
      { at: 100, actor: { pose: 'wave' }, props: { vh: { x: 56, dur: 2000 } } },
      { at: 2500, actor: { x: 50, dur: 900, pose: 'go' } },
      { at: 3500, actor: { o: 0, pose: 'stand' } },
      { at: 3900, props: { vh: { x: -25, dur: 2100 } } } ] };
  }
  // show: สัตว์/สิ่งของเดินเข้ามา
  return { name: 'g-show', end: 6000, steps: [
    { at: 0, actor: { x: 30, dur: 0, pose: 'stand' }, props: { an: { e: g.e, x: 122, y: 88, s: 1.6, dur: 0 } } },
    { at: 100, props: { an: { x: 62, dur: 2200 } } },
    { at: 2400, actor: { pose: 'yes' }, props: { an: { y: 74, dur: 300 }, hp: { e: '❤️', x: 46, y: 18, s: 1.2, dur: 0 } } },
    { at: 2700, props: { an: { y: 88, dur: 300 } } }, { at: 3000, props: { an: { y: 74, dur: 300 } } },
    { at: 3300, props: { an: { y: 88, dur: 300 }, hp: { y: 4, o: 0, dur: 1500 } } } ] };
}
