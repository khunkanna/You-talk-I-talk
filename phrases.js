// สมุดวลีท่องเที่ยว: ใช้ได้แม้ไม่มีเน็ต  (py = พินอิน)
const CATS = {
  greet: { icon: '👋', name: { th: 'ทักทาย', zh: '问候', ja: '挨拶', en: 'Greetings' } },
  eat:   { icon: '🍜', name: { th: 'กินข้าว', zh: '用餐', ja: '食事', en: 'Food' } },
  go:    { icon: '🚕', name: { th: 'เดินทาง', zh: '出行', ja: '移動', en: 'Travel' } },
  shop:  { icon: '🛍️', name: { th: 'ช้อปปิ้ง', zh: '购物', ja: '買い物', en: 'Shopping' } },
  reply: { icon: '👌', name: { th: 'ตอบรับ', zh: '应答', ja: '返事', en: 'Replies' } },
  help:  { icon: '🆘', name: { th: 'ฉุกเฉิน', zh: '紧急', ja: '緊急', en: 'Emergency' } },
};

const PHRASES = [
  // greet
  { c: 'greet', e: '👋', th: 'สวัสดี', zh: '你好', py: 'nǐ hǎo', ja: 'こんにちは', en: 'Hello' },
  { c: 'greet', e: '🙏', th: 'ขอบคุณ', zh: '谢谢', py: 'xièxie', ja: 'ありがとう', en: 'Thank you' },
  { c: 'greet', e: '🙇', th: 'ขอโทษ', zh: '对不起', py: 'duìbuqǐ', ja: 'ごめんなさい', en: 'Sorry' },
  { c: 'greet', e: '😊', th: 'ยินดีที่ได้รู้จัก', zh: '很高兴认识你', py: 'hěn gāoxìng rènshi nǐ', ja: 'はじめまして', en: 'Nice to meet you' },
  { c: 'greet', e: '🖐️', th: 'ลาก่อน', zh: '再见', py: 'zàijiàn', ja: 'さようなら', en: 'Goodbye' },
  { c: 'greet', e: '🇹🇭', th: 'ฉันมาจากประเทศไทย', zh: '我来自泰国', py: 'wǒ láizì Tàiguó', ja: 'タイから来ました', en: 'I am from Thailand' },
  { c: 'greet', e: '🐢', th: 'พูดช้าๆ ได้ไหม', zh: '请说慢一点', py: 'qǐng shuō màn yìdiǎn', ja: 'ゆっくり話してください', en: 'Please speak slowly' },
  { c: 'greet', e: '❓', th: 'ฉันไม่เข้าใจ', zh: '我不明白', py: 'wǒ bù míngbai', ja: 'わかりません', en: "I don't understand" },
  // eat
  { c: 'eat', e: '🍜', th: 'หิวข้าวแล้ว', zh: '我饿了', py: 'wǒ è le', ja: 'お腹がすきました', en: "I'm hungry" },
  { c: 'eat', e: '📋', th: 'ขอเมนูหน่อย', zh: '请给我菜单', py: 'qǐng gěi wǒ càidān', ja: 'メニューをください', en: 'Menu, please' },
  { c: 'eat', e: '🌶️', th: 'ไม่เผ็ด', zh: '不要辣', py: 'bú yào là', ja: '辛くしないでください', en: 'Not spicy, please' },
  { c: 'eat', e: '💧', th: 'ขอน้ำเปล่า', zh: '请给我一杯水', py: 'qǐng gěi wǒ yì bēi shuǐ', ja: 'お水をください', en: 'Water, please' },
  { c: 'eat', e: '🧾', th: 'เก็บเงินด้วย', zh: '买单', py: 'mǎidān', ja: 'お会計をお願いします', en: 'The bill, please' },
  { c: 'eat', e: '😋', th: 'อร่อยมาก', zh: '很好吃', py: 'hěn hǎochī', ja: 'とてもおいしいです', en: 'Delicious!' },
  // go
  { c: 'go', e: '🚻', th: 'ห้องน้ำอยู่ที่ไหน', zh: '洗手间在哪里', py: 'xǐshǒujiān zài nǎlǐ', ja: 'トイレはどこですか', en: 'Where is the toilet?' },
  { c: 'go', e: '✈️', th: 'ไปสนามบิน', zh: '请带我去机场', py: 'qǐng dài wǒ qù jīchǎng', ja: '空港までお願いします', en: 'To the airport, please' },
  { c: 'go', e: '🏨', th: 'โรงแรมอยู่ที่ไหน', zh: '酒店在哪里', py: 'jiǔdiàn zài nǎlǐ', ja: 'ホテルはどこですか', en: 'Where is the hotel?' },
  { c: 'go', e: '🚇', th: 'สถานีรถไฟฟ้าอยู่ไหน', zh: '地铁站在哪里', py: 'dìtiězhàn zài nǎlǐ', ja: '地下鉄の駅はどこですか', en: 'Where is the subway station?' },
  { c: 'go', e: '📍', th: 'ไกลไหม', zh: '远吗', py: 'yuǎn ma', ja: '遠いですか', en: 'Is it far?' },
  // shop
  { c: 'shop', e: '💰', th: 'ราคาเท่าไหร่', zh: '多少钱', py: 'duōshao qián', ja: 'いくらですか', en: 'How much is it?' },
  { c: 'shop', e: '🏷️', th: 'ลดหน่อยได้ไหม', zh: '能便宜一点吗', py: 'néng piányi yìdiǎn ma', ja: '少し安くなりますか', en: 'Can you give a discount?' },
  { c: 'shop', e: '💳', th: 'จ่ายด้วยบัตรได้ไหม', zh: '可以刷卡吗', py: 'kěyǐ shuākǎ ma', ja: 'カードは使えますか', en: 'Can I pay by card?' },
  { c: 'shop', e: '📸', th: 'ถ่ายรูปได้ไหม', zh: '可以拍照吗', py: 'kěyǐ pāizhào ma', ja: '写真を撮ってもいいですか', en: 'May I take a photo?' },
  // reply (al = คำพูดแบบอื่นที่ให้ความหมายเดียวกัน ใช้จับคู่ตอนพิมพ์/พูด)
  { c: 'reply', e: '👌', th: 'ตกลง', zh: '好的', py: 'hǎo de', ja: 'オーケー', en: 'OK',
    al: { th: ['โอเค', 'โอเคร', 'โอเค ตกลง', 'ok', 'okay', 'เอาเลย', 'ได้เลย ตกลง'], zh: ['好', '行', '没问题', '可以的', 'ok', 'okay'], ja: ['オッケー', 'オーケー', 'ok', '了解', '了解です', 'いいよ', 'いいですよ'], en: ['okay', 'o.k.', 'alright', 'all right', 'okey', 'fine'] } },
  { c: 'reply', e: '👍', th: 'ได้', zh: '可以', py: 'kěyǐ', ja: 'いいですよ', en: 'Sure',
    al: { th: ['ได้เลย', 'ได้ครับ', 'ได้ค่ะ'], zh: ['可以啊', '当然可以'], ja: ['もちろん', 'はい、いいですよ'], en: ['sure thing', 'of course', 'no problem'] } },
  { c: 'reply', e: '✅', th: 'ใช่', zh: '是的', py: 'shì de', ja: 'はい', en: 'Yes',
    al: { th: ['ใช่แล้ว', 'ครับ', 'ค่ะ', 'จ้ะ'], zh: ['是', '对', '对的', '嗯'], ja: ['ええ', 'そうです'], en: ['yeah', 'yep', 'yup', 'correct'] } },
  { c: 'reply', e: '❌', th: 'ไม่ใช่', zh: '不是', py: 'bú shì', ja: 'いいえ', en: 'No',
    al: { th: ['ไม่', 'ไม่ครับ', 'ไม่ค่ะ'], zh: ['不', '不对', '没有'], ja: ['違います', 'ちがいます'], en: ['nope', 'not really'] } },
  { c: 'reply', e: '🙂', th: 'ไม่เป็นไร', zh: '没关系', py: 'méi guānxi', ja: '大丈夫です', en: "It's okay",
    al: { th: ['ไม่เป็นไรครับ', 'ไม่เป็นไรค่ะ', 'ไม่มีปัญหา'], zh: ['没事', '没问题的'], ja: ['大丈夫', 'だいじょうぶ'], en: ["it's fine", 'never mind', 'no worries'] } },
  { c: 'reply', e: '💡', th: 'เข้าใจแล้ว', zh: '明白了', py: 'míngbai le', ja: 'わかりました', en: 'I understand',
    al: { th: ['เข้าใจ', 'รู้แล้ว', 'รับทราบ'], zh: ['我明白了', '懂了', '知道了'], ja: ['分かりました', 'わかった', '了解しました'], en: ['got it', 'i see', 'understood'] } },
  { c: 'reply', e: '⏳', th: 'รอสักครู่', zh: '请稍等', py: 'qǐng shāo děng', ja: '少々お待ちください', en: 'Please wait a moment',
    al: { th: ['รอแป๊บ', 'รอสักครู่นะ', 'เดี๋ยวก่อน'], zh: ['稍等', '等一下'], ja: ['ちょっと待って', '少々お待ちを'], en: ['wait a moment', 'one moment', 'hold on'] } },
  { c: 'reply', e: '🙅', th: 'ไม่เอา ขอบคุณ', zh: '不用了，谢谢', py: 'bú yòng le, xièxie', ja: '結構です', en: 'No, thank you',
    al: { th: ['ไม่เอาครับ', 'ไม่ต้องครับ', 'ไม่ต้อง'], zh: ['不用了', '不要'], ja: ['いりません', '大丈夫です、結構です'], en: ['no thanks', 'no thank you'] } },
  { c: 'reply', e: '🤗', th: 'ไม่เป็นไรครับ ยินดี', zh: '不客气', py: 'bú kèqi', ja: 'どういたしまして', en: "You're welcome",
    al: { th: ['ยินดีครับ', 'ยินดีค่ะ', 'ด้วยความยินดี'], zh: ['别客气', '不用谢'], ja: ['いえいえ', 'とんでもないです'], en: ['my pleasure', 'no problem at all', 'anytime'] } },
  // help
  { c: 'help', e: '🆘', th: 'ช่วยด้วย', zh: '救命', py: 'jiùmìng', ja: '助けて', en: 'Help!' },
  { c: 'help', e: '🏥', th: 'ฉันต้องการหมอ', zh: '我需要医生', py: 'wǒ xūyào yīshēng', ja: '医者が必要です', en: 'I need a doctor' },
  { c: 'help', e: '👮', th: 'เรียกตำรวจ', zh: '请叫警察', py: 'qǐng jiào jǐngchá', ja: '警察を呼んでください', en: 'Call the police' },
  { c: 'help', e: '🤧', th: 'ฉันแพ้อาหารทะเล', zh: '我对海鲜过敏', py: 'wǒ duì hǎixiān guòmǐn', ja: '海鮮アレルギーです', en: "I'm allergic to seafood" },
  { c: 'help', e: '📞', th: 'ช่วยติดต่อสถานทูตไทย', zh: '请联系泰国大使馆', py: 'qǐng liánxì Tàiguó dàshǐguǎn', ja: 'タイ大使館に連絡してください', en: 'Please contact the Thai embassy' },
];
