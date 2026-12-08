/* =========================================================
   NAME YOUR NUMBER — Shark Tank lesson · Balkon School
   Content file. Clips: official YouTube uploads (embedded).
   ========================================================= */

const VIDEOS = {
  SD: { id: 'ae5MssJ8en4', name: 'Scrub Daddy', src: 'Shark Tank Global', ep: 'Shark Tank US · S4 E7', url: 'https://www.youtube.com/watch?v=ae5MssJ8en4' },
  DB: { id: 'um-iVXiXedc', name: 'Doorbot', src: 'Shark Tank Global', ep: 'Shark Tank US · S5 E9', url: 'https://www.youtube.com/watch?v=um-iVXiXedc' },
  BO: { id: 'RlALuStBplY', name: 'Bombas', src: 'Sony Pictures Television', ep: 'Shark Tank US · S6 E1', url: 'https://www.youtube.com/watch?v=RlALuStBplY' }
};

/* ---------- VOCAB A: Money talk ---------- */
const VOCAB_A = [
  { cat: 'THE ASK · ПРОХАННЯ', title: 'What you want', items: [
    { w: 'equity', ua: 'частка в капіталі компанії', p: 'give up / keep equity · X% equity in sth', ex: ['How much equity are you willing to give up?', 'The founders kept 80% of the equity.'], tip: 'Незлічуване: 10% equity, без артикля. Але a 10% stake.' },
    { w: 'a stake', ua: 'частка (у компанії)', p: 'a stake in sth · take / sell a stake', ex: ['She took a 20% stake in the company.', 'He sold his stake last year.'], tip: 'have a stake in sth — також «бути особисто зацікавленим у результаті».' },
    { w: 'valuation', ua: 'оцінка вартості компанії', p: 'at a valuation of … · a $2 million valuation', ex: ['They raised money at a $4 million valuation.', 'Your valuation is way too high.'], tip: 'Дієслово: value a company at $1M — оцінити компанію в $1 млн.' },
    { w: 'the ask', ua: 'сума, яку просять', p: "What's the ask? · the ask is …", ex: ["So what's your ask?", 'The ask was $700,000 for 10%.'], tip: 'Ask тут — іменник: What\'s the ask?' }
  ]},
  { cat: 'MONEY · ГРОШІ', title: 'In and out', items: [
    { w: 'sales to date', ua: 'загальні продажі на цей момент', p: 'What are your sales to date?', ex: ['What are your sales to date?', 'Sales to date are just over $1 million.'], tip: 'to date = «досі, станом на зараз». Не «to day».' },
    { w: 'revenue', ua: 'виручка, дохід', p: 'generate / bring in revenue', ex: ['The app brings in $20,000 in revenue a month.', 'Revenue doubled last year.'], tip: 'revenue ≠ profit. Прибуток — це виручка мінус витрати.' },
    { w: 'margin', ua: 'маржа, націнка', p: 'a high / thin margin · a 54% margin', ex: ['Socks have thin margins.', "What's your margin on each unit?"], tip: 'profit margin — те саме, повніше.' },
    { w: 'cost of goods (sold)', ua: 'собівартість товару', p: 'COGS · the cost to make one', ex: ['Our cost of goods is about a dollar a unit.', 'A royalty increases your cost of goods.'], tip: 'Скорочення COGS читають як [kɒɡz] або повністю.' },
    { w: 'wholesale · retail', ua: 'гурт · роздріб', p: 'sell sth wholesale · retail at / for $X', ex: ['We sell it for $2.80 wholesale.', 'It retails for $199.'], tip: 'retail — ще й дієслово: «продаватися в роздріб за».' }
  ]},
  { cat: 'GROWTH · РІСТ', title: 'Proof it works', items: [
    { w: 'traction', ua: 'перші докази попиту', p: 'gain / get traction', ex: ['The idea is gaining traction.', 'Investors want to see traction, not plans.'], tip: 'Буквально — зчеплення колеса з дорогою.' },
    { w: 'proof of concept', ua: 'доказ, що ідея працює', p: 'a proof of concept · serve as proof of concept', ex: ['Our first 500 customers were our proof of concept.', 'We need a proof of concept before we invest.'], tip: 'Часто скорочують до PoC.' },
    { w: 'scale · scalable', ua: 'масштабувати(ся) · масштабований', p: 'scale up · a scalable model', ex: ['Can this business scale?', "Word of mouth isn't scalable."], tip: 'scale up ↔ scale back (скоротити).' },
    { w: 'plateau', ua: 'вийти на плато, перестати рости', p: 'sales plateau · hit a plateau', ex: ['Our growth has plateaued.', 'Sales hit a plateau in spring.'], tip: 'І дієслово, і іменник. Знайоме з навчання: the intermediate plateau.' }
  ]},
  { cat: 'DEAL TYPES · ВИДИ УГОД', title: 'Whose money, whose risk', items: [
    { w: 'a royalty', ua: 'роялті — платіж з кожного продажу', p: 'a royalty on sth · X cents a unit', ex: ['He asked for a 50-cent royalty on every unit.', 'Authors earn royalties on every copy sold.'], tip: 'Улюблена конструкція Кевіна О\'Лірі.' },
    { w: 'in perpetuity', ua: 'безстроково, назавжди', p: 'X cents a unit in perpetuity', ex: ['Ten cents a unit — in perpetuity.', 'The rights were granted in perpetuity.'], tip: 'Синонім — forever.' },
    { w: 'a line of credit', ua: 'кредитна лінія', p: 'open / extend a line of credit', ex: ["We'd like a $200,000 line of credit.", 'The bank extended our line of credit.'], tip: 'Беруть, скільки треба і коли треба, у межах ліміту.' },
    { w: 'finance sth', ua: 'фінансувати', p: 'finance the inventory / an expansion', ex: ["I'll finance the inventory.", 'How will you finance the expansion?'], tip: 'inventory — товарні запаси на складі.' }
  ]},
  { cat: 'MOVES · ХОДИ', title: 'Making it work', items: [
    { w: 'a counteroffer', ua: 'зустрічна пропозиція', p: 'make a counteroffer · counter (with)', ex: ['She countered with $150,000 for 20%.', "What's your counteroffer?"], tip: 'Дієслово: counter (with sth).' },
    { w: 'sweeten the deal / the pot', ua: 'зробити пропозицію привабливішою', p: 'sweeten the deal (with sth)', ex: ['To sweeten the deal, he offered free delivery.', 'Can you sweeten the pot a little?'], tip: 'the pot — «банк» у покері.' },
    { w: 'meet in the middle', ua: 'піти на компроміс посередині', p: 'meet sb (somewhere) in the middle · split the difference', ex: ["You want 25, I'm offering 15 — let's meet in the middle.", "Let's split the difference: 20%."], tip: 'split the difference — буквально «поділити різницю».' },
    { w: 'lowball', ua: 'пропонувати занижену ціну', p: 'lowball sb · a lowball offer', ex: ["Don't lowball me.", "That's a lowball offer."], tip: 'Протилежне — a generous offer.' }
  ]},
  { cat: 'PRESSURE · ТИСК', title: 'When it heats up', items: [
    { w: 'a bidding war', ua: 'війна ставок', p: 'spark / start a bidding war', ex: ['The pitch sparked a bidding war.', 'Two publishers got into a bidding war.'], tip: 'bid — ставка; outbid sb — перебити чиюсь ставку.' },
    { w: 'on the table', ua: 'на столі (про пропозицію)', p: 'put sth on / take sth off the table', ex: ['You have two offers on the table.', 'That offer is off the table now.'], tip: 'Off the table — пропозиція більше не діє.' },
    { w: 'take it or leave it', ua: 'або так, або ніяк', p: 'вживають як окреме речення', ex: ['$200k for 20%. Take it or leave it.', "It's my final offer — take it or leave it."], tip: 'Близьке за змістом: This is my final offer.' },
    { w: 'a deal-breaker', ua: 'умова, через яку угоди не буде', p: 'be a deal-breaker (for sb)', ex: ['The royalty is a deal-breaker for us.', 'Is the price a deal-breaker?'], tip: 'Вживають і поза бізнесом: про стосунки, квартири тощо.' }
  ]},
  { cat: 'SAYING NO · ВІДМОВА', title: 'Out, politely', items: [
    { w: "I'm out", ua: 'я виходжу (з угоди)', p: "for that reason / for those reasons, I'm out", ex: ["Great product, but for those reasons, I'm out.", "I just don't see it. I'm out."], tip: "Фірмова фраза шоу. Поза ним частіше кажуть I'll pass." },
    { w: 'pass on sth', ua: 'відмовитися від чогось', p: 'pass on an offer / an opportunity', ex: ['Four sharks passed on Doorbot.', "I'll pass, thanks."], tip: 'Не плутайте з pass sth on — передати далі.' },
    { w: 'walk away', ua: 'піти, відмовитися від угоди', p: 'walk away (from sth) · walk away with sth', ex: ['Always be ready to walk away.', 'He walked away from a $700,000 offer.'], tip: 'walk away with a deal — піти з угодою.' },
    { w: 'decline', ua: 'відхилити', p: 'decline an offer · respectfully decline', ex: ["We're going to respectfully decline.", 'She declined the invitation.'], tip: 'Ще одне значення: падати, зменшуватися — sales declined.' }
  ]},
  { cat: 'RISK · РИЗИК', title: 'What sharks fear', items: [
    { w: 'a commodity', ua: 'масовий товар без відмінностей', p: 'a commodity product / market', ex: ['Socks are a commodity.', 'In a commodity market, you compete on price.'], tip: 'Коли товар — commodity, вирізнитися можна лише брендом або ціною.' },
    { w: 'a one-product company', ua: 'компанія одного продукту', p: 'be a one-product company', ex: ['Investors worry about one-product companies.', "We won't be a one-product company for long."], tip: 'Ризик: один невдалий рік — і бізнесу немає.' },
    { w: 'market share', ua: 'частка ринку', p: 'gain / lose market share', ex: ["You have no market share yet.", 'They lost market share to cheaper brands.'], tip: 'Незлічуване: market share, без a.' },
    { w: 'a disaster waiting to happen', ua: 'катастрофа, яка неодмінно станеться', p: 'sth is a disaster waiting to happen', ex: ['Depending on one client is a disaster waiting to happen.', 'That old bridge is a disaster waiting to happen.'], tip: 'Цю фразу ви почуєте в Clip 3.' }
  ]}
];

/* ---------- VOCAB B: Words from the clips ---------- */
const VOCAB_B = [
  { cat: 'CLIP 1 · THE PITCH', title: 'Scrub Daddy', items: [
    { w: 'seek', ua: 'шукати, прагнути отримати', p: 'be seeking + noun', clip: 'Clip 1 · 0:23 — формула прохання: seeking … in exchange for …', ex: ["We're seeking $50,000 for 8% of the company."], tip: 'Звучить у формулі прохання: seeking … in exchange for …' },
    { w: 'in exchange for', ua: 'в обмін на', p: 'sth in exchange for sth', clip: 'Clip 1 · 0:23 — у тому самому реченні.', ex: ["I'll edit your CV in exchange for a coffee."], tip: 'Не «in exchange of».' },
    { w: 'heavy-duty', ua: 'посилений, для важкої роботи', p: 'heavy-duty + noun', clip: 'Clip 1 · 0:53 — холодна губка для heavy-duty scrubbing.', ex: ['You need heavy-duty boots for this hike.'], tip: 'Тільки перед іменником. Протилежне — light-duty.' }
  ]},
  { cat: 'CLIP 2 · THE GRILLING', title: 'Scrub Daddy', items: [
    { w: 'north of', ua: 'понад, більше ніж', p: 'just north of + число', clip: 'Clip 2 · 2:30 — продажі трохи north of $100,000.', ex: ['The flat costs north of $200,000.'], tip: 'south of — менше ніж.' },
    { w: 'pending', ua: 'що очікує розгляду', p: 'patent pending · two more pending', clip: 'Clip 2 · 2:35 — один патент є, ще два pending.', ex: ['The decision is still pending.'], tip: 'На упаковках: Patent Pending.' },
    { w: 'capacity', ua: 'виробнича потужність', p: 'need / increase capacity · at full capacity', clip: 'Clip 2 · 2:57 — гроші потрібні на capacity.', ex: ['The factory is running at full capacity.'], tip: 'Також «місткість»: a stadium with a capacity of 50,000.' }
  ]},
  { cat: "CLIP 3 · THE NO'S", title: 'Scrub Daddy', items: [
    { w: 'buy into sth', ua: 'повірити в, прийняти (ідею)', p: "buy into an idea / a vision", clip: "Clip 3 · 3:55 — акула не buy into бачення роздрібу.", ex: ["I don't buy into the hype around this app."], tip: 'Нічого спільного з купівлею — це про віру.' },
    { w: 'put sth aside', ua: 'відкласти, не брати до уваги', p: 'put aside + noun / put sth aside', clip: 'Clip 3 · 4:45 — «добре, відкладімо QVC…»', ex: ['Putting the price aside, is it any good?'], tip: 'Ще значення: відкладати гроші — put money aside.' },
    { w: 'not for long', ua: 'ненадовго; це скоро зміниться', p: 'коротка відповідь-заперечення', clip: 'Clip 3 · 4:50 — на «ви компанія одного продукту».', ex: ['"You\'re the new guy." — "Not for long."'], tip: 'Сильна коротка відповідь на закид.' }
  ]},
  { cat: 'CLIP 4 · BIDDING WAR', title: 'Scrub Daddy', items: [
    { w: 'recap', ua: 'підсумувати', p: "let's recap · a quick recap", clip: "Clip 4 · 9:26 — хтось пропонує підсумувати всі пропозиції.", ex: ["Let's recap what we agreed today."], tip: 'Іменник і дієслово: give a recap / recap sth.' },
    { w: 'make up your mind', ua: 'вирішити, визначитися', p: 'make up your mind (about sth)', clip: 'Clip 4 · 10:45 — Аарона змушують вирішити просто зараз.', ex: ["Make up your mind — we're leaving in five minutes."], tip: 'Можна й так: make your mind up.' },
    { w: 'Would you consider…?', ua: 'Чи погодилися б ви…?', p: 'Would you consider + -ing?', clip: 'Clip 4 · 11:08 — Аарон торгується за частку.', ex: ['Would you consider lowering the price?'], tip: 'Після consider — тільки -ing.' }
  ]},
  { cat: 'CLIP 5 · DOORBOT', title: 'The pitch', items: [
    { w: 'ubiquitous', ua: 'всюдисущий, поширений усюди', p: 'ubiquitous + noun · become ubiquitous', clip: 'Clip 5 · 0:54 — про звичайний дверний дзвінок.', ex: ['Smartphones have become ubiquitous.'], tip: 'Наголос: u-BIQ-ui-tous /juːˈbɪkwɪtəs/.' },
    { w: 'Think of it as…', ua: 'Уявіть це як…', p: 'Think of it as + noun', clip: 'Clip 5 · 1:43 — найсильніша метафора пітчу.', ex: ['Think of it as Netflix, but for audiobooks.'], tip: 'Класичний хід пітчу: нове через знайоме.' },
    { w: 'disrupt (a market)', ua: 'перевернути (ринок)', p: 'disrupt + market / industry · disruptive', clip: 'Clip 5 · 4:10 — Джеймі хоче disrupt ринок дорогих систем.', ex: ['Streaming disrupted the music industry.'], tip: 'disruption — улюблене слово стартапів.' }
  ]},
  { cat: 'CLIP 5 · DOORBOT', title: 'Numbers & doubts', items: [
    { w: 'landed cost', ua: 'собівартість з доставкою на склад', p: 'landed in + place', clip: 'Clip 5 · 3:14 — $81.83 «landed» у США.', ex: ['Our landed cost is $4 per unit.'], tip: 'Включає виробництво, доставку, мито.' },
    { w: 'nimble', ua: 'гнучкий, спритний', p: 'stay / be nimble', clip: 'Clip 5 · 4:33 — відповідь на «технології вас замінять».', ex: ['Small teams can be more nimble than corporations.'], tip: 'Буквально — «прудкий» (про пальці, рухи).' },
    { w: 'take stock', ua: 'оцінити ситуацію, підбити підсумки', p: "let's take stock (of sth)", clip: "Clip 6 · 7:03 — Кевін перед пропозицією.", ex: ["Let's take stock of what we've learned."], tip: 'stock — запаси; take stock — «провести інвентаризацію».' }
  ]},
  { cat: 'CLIP 6 · THE OFFER', title: 'Doorbot', items: [
    { w: 'recoup', ua: 'повернути (вкладені гроші)', p: 'recoup your investment / costs', clip: 'Clip 6 · 7:27 — роялті знижується, коли Кевін recoups $700,000.', ex: ['It took three years to recoup the investment.'], tip: 'Синонім — recover.' },
    { w: 'commensurate with', ua: 'співмірний з, відповідний', p: 'be commensurate with the risk / experience', clip: 'Clip 6 · 8:05 — Кевін про ризик.', ex: ['Salary will be commensurate with experience.'], tip: 'Часто у вакансіях: salary commensurate with experience.' },
    { w: 'waver', ua: 'вагатися, коливатися', p: 'waver (between …)', clip: 'Clip 6 · 9:04 — Кевін каже, що Джеймі вагався.', ex: ['She never wavered in her decision.'], tip: 'Не плутати з waiver — відмова від права.' }
  ]},
  { cat: 'CLIP 7 · BOMBAS', title: 'The valuation', items: [
    { w: 'ludicrous', ua: 'безглуздий, смішний', p: 'a ludicrous idea / price', clip: 'Clip 7 · 3:40 — оцінка в $4 млн для шкарпеток.', ex: ['Paying $15 for a coffee is ludicrous.'], tip: 'Сильніше за ridiculous.' },
    { w: 'word of mouth', ua: 'сарафанне радіо', p: 'by / through word of mouth', clip: 'Clip 7 · 4:37 — усі продажі прийшли завдяки йому.', ex: ['We got our first clients through word of mouth.'], tip: 'Без артикля: word of mouth.' },
    { w: 'be on the hook (for sth)', ua: 'бути відповідальним (фінансово)', p: 'be on the hook for + сума / sth', clip: 'Clip 7 · 9:46 — Деймонд уже on the hook за товар.', ex: ["If it fails, I'm on the hook for the loan."], tip: 'let sb off the hook — звільнити від відповідальності.' }
  ]}
];

/* ---------- CHECKLIST ---------- */
const CHECKLIST = [
  'structure a short pitch: who I am → the ask → problem → solution → proof → vision',
  'state an ask correctly: I\'m seeking … in exchange for …% equity',
  'calculate a valuation and say big numbers and percentages naturally',
  'understand the questions investors ask and what each one is really checking',
  'answer an objection briefly, without over-explaining',
  'make firm and soft offers with if, as long as, provided that, unless',
  'talk about missed opportunities with third and mixed conditionals',
  'tell the difference between equity, royalty and debt',
  'recognise negotiation moves: anchor, concession, counteroffer, sweetener'
];

/* ---------- QUIZ ---------- */
const QUIZ = [
  { q: 'An entrepreneur asks for $200,000 for 20%. What is the valuation?', o: ['$400,000', '$1,000,000', '$2,000,000', '$4,000,000'], a: 1 },
  { q: 'Choose the correct question.', o: ['Would you consider to come down to 20%?', 'Would you consider coming down to 20%?', 'Would you consider come down to 20%?', 'Would you consider that come down to 20%?'], a: 1 },
  { q: 'A royalty is…', o: ['a share of the company', 'a loan with interest', 'a payment on every unit sold', 'a one-time bonus'], a: 2 },
  { q: 'If you ___ the inventory, we\'ll sign today.', o: ['will finance', 'finance', 'would finance', 'financed'], a: 1 },
  { q: 'If the sharks had invested in 2013, they ___ much richer now.', o: ['will be', 'would have been', 'would be', 'had been'], a: 2 },
  { q: '"Sales are just north of $100,000" means sales are…', o: ['a little more than $100,000', 'a little less than $100,000', 'exactly $100,000', 'growing in the north'], a: 0 },
  { q: 'Unless you ___ your valuation, I\'m out.', o: ["don't lower", 'lower', 'will lower', 'lowered'], a: 1 },
  { q: 'Which line is a sweetener?', o: ["I'm out.", "I'll also finance your inventory.", "Your valuation is ludicrous.", "Let's recap."], a: 1 },
  { q: '"Word of mouth isn\'t scalable" means…', o: ['People don\'t talk about the product.', 'Recommendations alone won\'t grow the business fast enough.', 'The product is too expensive.', 'Advertising doesn\'t work.'], a: 1 },
  { q: 'How do you say 17.5%?', o: ['seventeen and half percents', 'seventeen comma five percent', 'seventeen and a half percent', 'seventeen and a half percents'], a: 2 },
  { q: 'Which sentence is about a deal that can no longer happen?', o: ["If you give me 25%, I'll invest.", "I'd invest if you gave me 25%.", "If you had given me 25%, I would have invested.", "I'll invest as long as you give me 25%."], a: 2 },
  { q: 'Why did Jamie decline Kevin\'s offer?', o: ["Kevin's valuation was too low.", 'A royalty would drain cash he needed; debt is cheaper and can be paid off.', 'He had a better offer from Mark.', "He didn't need the money."], a: 1 }
];

/* ---------- PHRASE BANK ---------- */
const PHRASES = [
  { h: 'PITCHING', p: ["I'm seeking … in exchange for …", 'Think of it as …', 'Let me show you how it works.', 'Our sales to date are …', 'With your help, …'] },
  { h: 'PUSHING BACK', p: ["That's a fair point. Let me address that.", 'I hear you, but …', 'With respect, …', 'Not for long.', "Here's the thing: …"] },
  { h: 'NEGOTIATING', p: ['Would you consider …ing?', "I'd be willing to … if …", '… as long as / provided that …', "Let's meet in the middle.", "Let's recap."] },
  { h: 'SAYING NO', p: ["It's just not for me.", "I don't see …", "For those reasons, I'm out.", 'We\'re going to respectfully decline.', "That's a deal-breaker for us."] }
];
