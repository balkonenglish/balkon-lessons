/* =========================================================
   SAY LESS, MEAN MORE — Love Actually lesson · Balkon School
   Content file. Clips: official uploads (RomComs channel), embedded.
   ========================================================= */

const VIDEOS = {
  WR: { id: 'fdU_xBtTCSI', name: 'Gift wrap', story: 'Harry & Karen', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=fdU_xBtTCSI' },
  NK: { id: 'EQYkyeLAD7w', name: 'The necklace', story: 'Harry & Karen', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=EQYkyeLAD7w' },
  QP: { id: 'BmT9Ar41Kn4', name: 'The wedding video', story: 'Mark & Juliet', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=BmT9Ar41Kn4' },
  PM: { id: 'pBmo_xlPILU', name: 'The press conference', story: 'The Prime Minister', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=pBmo_xlPILU' },
  CC: { id: 'DFgGb_R_8x8', name: 'The cue cards', story: 'Mark & Juliet', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=DFgGb_R_8x8' },
  DR: { id: 'fUQ3A_MkOFg', name: 'Driving you', story: 'Jamie & Aurelia', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=fUQ3A_MkOFg' },
  JA: { id: 'PBN9GWGD720', name: 'The proposal', story: 'Jamie & Aurelia', src: 'RomComs', ep: 'Love Actually (2003)', url: 'https://www.youtube.com/watch?v=PBN9GWGD720' }
};

/* ---------- VOCAB A: Christmas, British-style + softeners ---------- */
const VOCAB_A = [
  { cat: 'PRESENTS · ПОДАРУНКИ', title: 'Presents', items: [
    { w: 'gift-wrapped', ua: 'запакований як подарунок', p: 'Would you like it gift-wrapped? · gift-wrap sth', ex: ['Would you like it gift-wrapped?', 'All orders can be gift-wrapped for £3.'], tip: 'Дієслово — gift-wrap; wrapping paper — пакувальний папір.' },
    { w: 'wrapping paper', ua: 'пакувальний папір', p: 'a roll of wrapping paper', ex: ['We ran out of wrapping paper on Christmas Eve.', 'The kids tore off the wrapping paper in seconds.'], tip: 'Розгортати подарунок — unwrap a present або open a present.' },
    { w: 'stocking filler', ua: 'дрібний подарунок «у шкарпетку»', p: 'a good / cheap stocking filler', ex: ['Lip balm makes a great stocking filler.', 'I need a few stocking fillers for the kids.'], tip: 'Британське. В американській англійській — stocking stuffer.' },
    { w: 'Secret Santa', ua: 'таємний Санта — обмін подарунками в колективі', p: 'do Secret Santa · my Secret Santa', ex: ['Our office does Secret Santa with a £10 limit.', 'Who did you get for Secret Santa?'], tip: 'Get sb for Secret Santa — витягнути когось у жеребкуванні.' },
    { w: 'regift', ua: 'передарувати', p: 'regift sth (to sb)', ex: ["I'm going to regift this candle to my aunt.", 'Never regift something to the person who gave it to you.'], tip: 'Розмовне слово, але його розуміють усі.' }
  ]},
  { cat: 'TRADITIONS · ТРАДИЦІЇ', title: 'Traditions', items: [
    { w: 'carol singers', ua: 'колядники', p: 'go carol singing · a carol', ex: ['Some carol singers knocked on our door last night.', 'We went carol singing for charity.'], tip: 'carol — різдвяна пісня, колядка.' },
    { w: 'nativity play', ua: 'різдвяна вистава (про народження Христа)', p: 'the school nativity play', ex: ['My son is a sheep in the nativity play.', 'Every parent goes to the nativity play.'], tip: 'У Love Actually дівчинка грає у виставі… лобстера.' },
    { w: 'Christmas cracker', ua: 'різдвяна хлопавка з паперовою короною', p: 'pull a cracker', ex: ['We pull crackers before Christmas dinner.', 'My cracker had a paper crown and a terrible joke.'], tip: 'Хлопавку тягнуть удвох за два кінці — pull a cracker with sb.' },
    { w: 'mince pie', ua: 'різдвяний пиріжок із сухофруктами', p: 'a plate of mince pies', ex: ['We leave a mince pie out for Father Christmas.', 'I ate far too many mince pies.'], tip: 'Попри назву, м’яса (mince) там зазвичай немає.' },
    { w: 'Boxing Day', ua: 'День подарунків, 26 грудня', p: 'on Boxing Day · the Boxing Day sales', ex: ['The shops open again on Boxing Day.', 'I bought a coat in the Boxing Day sales.'], tip: 'Вихідний у Британії. Нічого спільного з боксом.' },
    { w: 'the office Christmas party', ua: 'корпоратив', p: 'at the office Christmas party', ex: ['Nobody talks about what happened at the office Christmas party.', 'Are you going to the office Christmas party?'], tip: 'Слова «корпоратив» в англійській немає: work party, office party.' }
  ]},
  { cat: 'SOFTENERS · М’ЯКШУВАЧІ', title: 'Softeners', items: [
    { w: 'quite', ua: 'досить; (з абсолютними словами) цілком', p: 'quite good · quite a long time · quite right', ex: ['The film was quite good, I suppose.', "You're quite right."], tip: 'У британській quite good — «нормально», а не «дуже добре». Американці частіше мають на увазі «дуже».' },
    { w: 'rather', ua: 'досить, помітно (часто з відтінком «більше, ніж хотілося б»)', p: 'rather + adj · rather a + adj + noun', ex: ['It was rather cold in the office.', 'That was rather a long meeting.'], tip: 'З позитивним словом — приємне здивування: rather good = краще, ніж я чекав.' },
    { w: 'a bit', ua: 'трохи', p: 'a bit + негативний або нейтральний прикметник · a bit + comparative', ex: ["I'm a bit tired.", 'Could you make it a bit shorter?'], tip: 'Не кажуть a bit nice / a bit beautiful. Але a bit better, a bit nicer — можна.' },
    { w: 'not particularly', ua: 'не дуже, не особливо (насправді — зовсім ні)', p: 'not particularly + adj / verb', ex: ["I'm not particularly keen on karaoke.", "He wasn't particularly helpful."], tip: 'Класичне британське заперечення через пом’якшення.' },
    { w: 'not exactly', ua: 'не зовсім (насправді — навпаки)', p: 'not exactly + adj', ex: ["It's not exactly cheap.", "He's not exactly a morning person."], tip: 'Часто з іронією: not exactly cheap = дуже дорого.' },
    { w: "I'm afraid", ua: 'на жаль, боюся, що…', p: "I'm afraid + clause", ex: ["I'm afraid I can't make it on Friday.", "I'm afraid that won't work for us."], tip: 'Не про страх: це ввічлива рамка для поганої новини або відмови.' },
    { w: 'I was wondering if', ua: 'я хотів(-ла) спитати, чи…', p: 'I was wondering if you could + verb', ex: ['I was wondering if you could help me with this.', 'I was wondering if we could move the call.'], tip: 'Минулий час тут — не про минуле, а про дистанцію: так звучить м’якше.' }
  ]}
];

/* ---------- VOCAB B: Words from the clips ---------- */
const VOCAB_B = [
  { cat: 'CLIP 1 · GIFT WRAP', title: 'Gift wrap', items: [
    { w: 'Looking for anything in particular?', ua: 'Шукаєте щось конкретне?', p: 'фраза продавця', ex: ['Looking for anything in particular, sir?', "Are you looking for anything in particular? — Just browsing, thanks."], tip: "Відповідь, якщо просто дивитеся: I'm just browsing / just looking, thanks.", clip: 'Руфус зустрічає Гаррі біля вітрини.' },
    { w: 'pop sth in', ua: 'швиденько покласти, закинути', p: 'pop sth in / into sth · pop out (to the shop)', ex: ['Let me just pop it in the box.', "I'll pop out for some milk."], tip: 'pop — улюблене британське дієслово для швидких дрібних дій.', clip: 'Let me just pop it in the box.' },
    { w: 'the work of a moment', ua: 'справа однієї секунди', p: "it's (but) the work of a moment", ex: ["Don't worry, it's the work of a moment.", 'Fixing the link was the work of a moment.'], tip: 'Звучить урочисто-старомодно — тому й смішно в устах Руфуса.', clip: 'It is but the work of a moment.' },
    { w: 'a final flourish', ua: 'фінальний ефектний штрих', p: 'add a final flourish', ex: ['She added a final flourish to the cake: gold stars.', 'The speech ended with a final flourish.'], tip: 'flourish — і «розквітати, процвітати»: The business is flourishing.', clip: 'This is the final flourish.' },
    { w: 'Could we be quite quick?', ua: 'Можна трохи швидше? (дуже м’яко)', p: 'Could we be + adj?', ex: ['Could we be quite quick? I have a train at six.', 'Could we be a bit quieter, please?'], tip: 'Ми замість ви — «давайте разом» звучить менш наказово.', clip: 'Прохання Гаррі, яке Руфус ігнорує.' }
  ]},
  { cat: 'CLIP 2 · THE NECKLACE', title: 'The necklace', items: [
    { w: 'a real first', ua: 'справжня новинка, такого ще не було', p: "that's a first · a real first", ex: ["You're on time? That's a real first!", 'Winning the award was a first for the team.'], tip: 'Часто з іронією: те, що мало б бути нормою, сталося вперше.', clip: "That's a real first." },
    { w: 'slightly special', ua: 'трошки особливий', p: 'slightly + adj', ex: ['This is a slightly special bottle — save it for New Year.', "I'm slightly worried about tomorrow."], tip: 'slightly — ще м’якше за a bit, звучить трохи формальніше.', clip: '…my other, slightly special, personal one.' },
    { w: 'stiff upper lip', ua: 'стриманість, «тримати обличчя»', p: 'keep a stiff upper lip', ex: ['She kept a stiff upper lip all evening.', 'The British stiff upper lip is partly a myth.'], tip: 'Ідіома не з кліпу, а про кліп: Карен плаче лише тоді, коли залишається сама.' }
  ]},
  { cat: 'CLIP 3 · THE WEDDING VIDEO', title: 'The wedding video', items: [
    { w: 'warm to sb', ua: 'проникнутися симпатією до когось', p: 'warm to sb / sth · never warm to sb', ex: ['I never really warmed to him.', 'The team slowly warmed to the new manager.'], tip: 'warm up to sb — американський варіант.', clip: "You've never particularly warmed to me." },
    { w: 'have a poke around', ua: 'пошукати, порившись', p: 'have a poke around (in sth)', ex: ["I'll have a poke around in the attic.", 'Have a poke around the site and tell me what you think.'], tip: 'Розмовне британське. Нейтрально — have a look around.', clip: "I'll have a poke around tonight." },
    { w: 'on the right track', ua: 'на правильному шляху', p: 'be on the right track', ex: ["I think we're on the right track with this design.", 'Keep going — you’re on the right track.'], tip: 'Протилежне — off track: збитися з курсу.', clip: 'Do you think we might be on the right track?' },
    { w: 'tape over sth', ua: 'записати поверх (на касету)', p: 'tape over sth', ex: ['He taped over our wedding video by mistake.'], tip: 'Слово з епохи VHS. Але over = «поверх» живе далі: paint over, write over.', clip: 'Марк каже, що, мабуть, записав поверх весілля.' },
    { w: "it's a self-preservation thing", ua: 'це щоб себе вберегти', p: "it's a … thing", ex: ["I don't read the comments. It's a self-preservation thing.", "I leave the office at six — it's a sanity thing."], tip: "It's a … thing — зручна модель, щоб пояснити звичку без довгих пояснень.", clip: 'Марк пояснює, чому був холодним.' }
  ]},
  { cat: 'CLIP 4 · THE PRESS CONFERENCE', title: 'The press conference', items: [
    { w: 'tiptoe around sth', ua: 'ходити навшпиньки довкола теми — уникати прямої розмови', p: "there's no point in tiptoeing around sth", ex: ["Let's not tiptoe around the budget problem.", "There's no point in tiptoeing around it."], tip: 'Близьке: beat about the bush — ходити околяса.', clip: "There's no point in tiptoeing around today." },
    { w: 'see sth through', ua: 'довести до кінця', p: 'see a project / plan through', ex: ['I started this project and I want to see it through.', 'She saw the reform through despite the criticism.'], tip: 'Не плутати з see through sb — бачити когось наскрізь.', clip: 'I have plans and I plan to see them through.' },
    { w: 'cover all manner of sins', ua: 'прикривати будь-що, усі гріхи', p: 'sth covers (a multitude / all manner of) sins', ex: ['"Restructuring" covers all manner of sins.', 'A good sauce covers a multitude of sins.'], tip: 'all manner of = all kinds of, але книжніше.', clip: 'I love that word "relationship". Covers all manner of sins…' },
    { w: 'special relationship', ua: '«особливі стосунки» — тісний союз Британії та США', p: 'the special relationship', ex: ['The special relationship goes back to Churchill.'], tip: 'Фразу популяризував Черчилль у 1946 році.', clip: 'Our special relationship is still very special.' },
    { w: 'bully', ua: 'кривдник; цькувати, тиснути силою', p: 'a bully · bully sb (into doing sth)', ex: ["Don't let them bully you into signing.", 'Bullies only respond to strength.'], tip: 'bullying — цькування, зокрема на роботі: workplace bullying.', clip: 'A friend who bullies us is no longer a friend.' },
    { w: 'respond to sth', ua: 'реагувати на щось', p: 'respond to strength / pressure / feedback', ex: ['Most clients respond to clear deadlines.', 'He only responds to pressure.'], tip: 'respond to, не respond on.', clip: 'Bullies only respond to strength.' }
  ]},
  { cat: 'CLIPS 5–7 · CARDS & JAMIE', title: 'Cards & Jamie', items: [
    { w: 'with any luck', ua: 'якщо пощастить', p: 'With any luck, + clause', ex: ["With any luck, we'll finish by five.", "With any luck, it won't rain."], tip: 'Схоже: hopefully, fingers crossed.', clip: 'Одна з карток Марка.' },
    { w: 'without hope or agenda', ua: 'нічого не чекаючи і без прихованої мети', p: 'without (an) agenda · a hidden agenda', ex: ["I'm saying this without any agenda.", 'Does she have a hidden agenda?'], tip: 'agenda — і «порядок денний» зустрічі, і «прихована мета».', clip: 'But for now let me say, without hope or agenda…' },
    { w: 'language barrier', ua: 'мовний бар’єр', p: 'overcome / break the language barrier', ex: ['Despite the language barrier, they understood each other.'], tip: 'Не language block — так не кажуть.', clip: 'Джеймі й Аурелія не говорять мовою одне одного.' },
    { w: 'propose (to sb)', ua: 'освідчитися', p: 'propose to sb · a proposal', ex: ['He proposed to her in Portugal.', 'She accepted his proposal.'], tip: 'propose sth — запропонувати ідею: I propose a short break.', clip: 'Джеймі освідчується португальською.' }
  ]}
];

/* ---------- Final quiz ---------- */
const QUIZ = [
  { q: 'Would you mind ___ the door?', o: ['closing', 'to close', 'close'], a: 0, why: 'would you mind + -ing.' },
  { q: "I'd rather you ___ tell anyone.", o: ["didn't", "don't", "won't"], a: 0, why: "I'd rather you + минулий час: I'd rather you didn't." },
  { q: 'Британське «It was quite good» рівним тоном означає…', o: ['нормально, але не вау', 'чудово', 'погано'], a: 0, why: 'quite + звичайний прикметник у BrE = «досить», без захвату.' },
  { q: 'The party was ___ nice.', o: ['quite', 'a bit', 'slightly'], a: 0, why: 'a bit і slightly — з негативними словами: a bit late, slightly expensive.' },
  { q: "Let's start, ___?", o: ['shall we', 'will we', "don't we"], a: 0, why: "Після let's — tag shall we." },
  { q: "I'm right, ___?", o: ["aren't I", "isn't I", "don't I"], a: 0, why: "I am → aren't I. Форми amn't у стандартній англійській немає." },
  { q: 'He hardly ever calls, ___?', o: ['does he', "doesn't he", 'is he'], a: 0, why: 'hardly, never, nobody вже заперечні — тому tag позитивний.' },
  { q: "There's no point in ___ around it.", o: ['tiptoeing', 'to tiptoe', 'tiptoe'], a: 0, why: "there's no point in + -ing." },
  { q: 'I have plans, and I plan to see them ___.', o: ['through', 'out', 'over'], a: 0, why: 'see sth through — довести до кінця.' },
  { q: 'Яка відмова звучить ввічливо, але твердо?', o: ["I'm afraid that won't work for us.", "That won't work, obviously.", 'No way.'], a: 0, why: "I'm afraid — рамка; won't work — тверда суть." },
  { q: '«It\'s not exactly cheap» означає…', o: ['Це дорого.', 'Це дешево.', 'Ціна точна.'], a: 0, why: 'not exactly — іронічне пом’якшення: насправді навпаки.' },
  { q: 'Mark says it «without hope or ___».', o: ['agenda', 'schedule', 'plan'], a: 0, why: 'without hope or agenda — нічого не чекаючи і без прихованої мети.' }
];

/* ---------- Phrase bank ---------- */
const PHRASES = [
  { h: 'Polite pressure', p: ['Would you mind …ing?', 'I was wondering if you could…', "I'm a bit pressed for time.", 'Could we be quite quick?', "Actually, I'd rather…", "I'm afraid I need it today."] },
  { h: 'Understatement', p: ['not bad at all', 'a bit of a problem', "not exactly cheap", "not particularly keen", 'rather long', "It's not ideal."] },
  { h: 'Standing your ground', p: ['I fear that…', "There's no point in tiptoeing around it.", 'With respect, …', 'We may be small, but…', 'From now on, I will…', 'I plan to see it through.'] },
  { h: 'Saying what matters', p: ['Without hope or agenda, …', "Just because it's Christmas, …", 'With any luck, …', 'To me, you are…', "It's a self-preservation thing.", 'Enough. Enough now.'] }
];
