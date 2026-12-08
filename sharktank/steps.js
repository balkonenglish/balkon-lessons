/* =========================================================
   STEPS — the lesson, step by step.
   Each step: left = clip or explanation, right = tasks.
   phase: before | while | after  (shown as a label on each task)
   ========================================================= */

const GRAMMAR_LEFT = `
<span class="kicker">Граматика торгу</span>
<h3>Умовні речення як шкала зобов'язань</h3>
<p>Це ті самі conditionals, що й у підручнику, — тільки подивимось на них очима переговорника. Кожен тип показує, наскільки твердо ви щось обіцяєте.</p>
<div class="lv lv1"><b>First conditional · тверда пропозиція</b><code>If + present, … will + V</code><i>If you sign today, we'll ship next week.</i><span>Умова реальна і досяжна. Виконаєте — буде. Так звучить пропозиція, від якої вже важко відступити.</span></div>
<div class="lv lv2"><b>Second conditional · м'яка пропозиція</b><code>If + past, … would + V</code><i>I'd invest if your margins were higher.</i><span>Гіпотеза: «я б…». Минулий час тут не про минуле — він створює дистанцію. Можна закинути ідею і легко від неї відмовитися.</span></div>
<div class="lv lv3"><b>Third conditional · угода, якої не буде</b><code>If + had V3, … would have V3</code><i>If they had cut the price, we would have signed.</i><span>Обидві частини — у минулому, якого вже не змінити: жаль, висновок, «розбір польотів».</span></div>
<div class="lv lv4"><b>Mixed conditional · наслідок сьогодні</b><code>If + had V3, … would + V (now)</code><i>If I had invested then, I would be rich now.</i><span>Рішення в минулому → результат зараз. Часто з now, today, still.</span></div>
<h4>А zero conditional?</h4>
<p><code>If + present, … present</code> — <i>If you heat ice, it melts.</i> Загальні правила й факти. У торгу трапляється рідко: <i>If a product sells on QVC, retailers notice.</i></p>
<h4>Як не загубитися</h4>
<table class="mini">
<tr><td>Кома</td><td>Якщо if-частина перша — кома: <i>If you agree, we'll sign.</i> Якщо друга — без коми: <i>We'll sign if you agree.</i></td></tr>
<tr><td>'d</td><td>'d — це would або had. <i>If they'd listened</i> = had listened; <i>they'd be rich</i> = would be.</td></tr>
<tr><td>were</td><td>У second conditional — <i>If I were you</i>; <i>If I was you</i> теж почуєте в розмові.</td></tr>
<tr><td>could / might</td><td>Замість would: <i>we might sign</i> (можливо), <i>we could sign</i> (змогли б).</td></tr>
</table>
<h4>Найввічливіший спосіб торгуватися</h4>
<p><code>Would you consider + -ing?</code> — <i>Would you consider lowering the price?</i></p>
<h4>Не плутайте</h4>
<table class="mini">
<tr><td class="x">If you will sign…</td><td class="ok">If you sign…</td></tr>
<tr><td class="x">If I would have known…</td><td class="ok">If I had known…</td></tr>
<tr><td class="x">…I would be rich now if I would invest</td><td class="ok">…if I had invested</td></tr>
<tr><td class="x">consider to lower</td><td class="ok">consider lowering</td></tr>
</table>`;

const CONDITIONS_LEFT = `
<span class="kicker">Граматика торгу · 2</span>
<h3>Не тільки if</h3>
<p>У торгу умову часто ставлять іншими словами — вони звучать чіткіше і точніше.</p>
<table class="mini">
<tr><td><b>as long as</b></td><td>за умови, що<br><i>We'll sign, as long as there's no royalty.</i></td></tr>
<tr><td><b>provided (that)</b></td><td>за умови, що<br><i>I'll invest, provided you finance the inventory.</i></td></tr>
<tr><td><b>unless</b></td><td>якщо не<br><i>Unless you lower your valuation, I'm out.</i></td></tr>
<tr><td><b>only if</b></td><td>лише якщо<br><i>We'll agree only if you give us a line of credit.</i></td></tr>
<tr><td><b>otherwise</b></td><td>інакше<br><i>Decide now. Otherwise, the offer's off the table.</i></td></tr>
<tr><td><b>What if…?</b></td><td>а якщо…? (пробний хід)<br><i>What if I took 15% and helped with retail?</i></td></tr>
<tr><td><b>in case</b></td><td>на випадок, якщо — <u>не умова</u><br><i>Bring the contract in case they want to sign.</i></td></tr>
</table>
<h4>Пастки</h4>
<table class="mini">
<tr><td class="x">Unless you don't lower…</td><td class="ok">Unless you lower…</td></tr>
<tr><td class="x">Provided that you will finance…</td><td class="ok">Provided that you finance…</td></tr>
<tr><td class="x">In case you give me 20%, I'll invest.</td><td class="ok">If you give me 20%, I'll invest.</td></tr>
</table>
<p class="hint">Після цих слів — теперішній час, як після if.</p>`;

const RING_LEFT = `
<span class="kicker">Що було далі</span>
<h3>The one that got away</h3>
<div class="fact"><b>2013</b>Джеймі відмовляється від пропозиції Кевіна і йде без угоди.</div>
<div class="fact"><b>2014</b>Doorbot перейменовують на Ring.</div>
<div class="fact"><b>2018</b>Amazon купує Ring — за даними Reuters, більш ніж за $1 млрд.</div>
<h4>Як про це говорити</h4>
<div class="lv lv3"><b>Минуле → минуле</b><code>If + had V3 → would have V3</code><i>If Jamie had said yes, he would have paid Kevin a share of every sale.</i></div>
<div class="lv lv4"><b>Минуле → зараз</b><code>If + had V3 → would + V</code><i>If the sharks had invested, they would be much richer now.</i></div>
<div class="lv lv2"><b>Зараз (характер) → минуле</b><code>If + past → would have V3</code><i>If Kevin weren't so obsessed with royalties, he might have got the deal.</i></div>
<p class="hint">Замість would можна might (можливо) або could (міг би): <i>he might have got the deal.</i></p>`;

const PITCH_LEFT = `
<span class="kicker">Ваш пітч</span>
<h3>Мовний чекліст</h3>
<p>Перед тим як писати, ось що має прозвучати у вашому тексті. Усе це ви вже тренували.</p>
<ul class="chk">
<li><b>Прохання за формулою</b><i>I'm seeking $… in exchange for …% equity in …</i></li>
<li><b>Знайоме порівняння</b><i>Think of it as … for …</i></li>
<li><b>Цифри вголос</b><i>sales to date · a 48% margin · one point two million</i></li>
<li><b>Відповідь на заперечення</b><i>That's a fair point. Let me address that.</i></li>
<li><b>Умова в торгу</b><i>Would you consider …ing? · I'd be willing to … if … · as long as …</i></li>
</ul>
<h4>Структура</h4>
<ol class="anat2"><li>Who you are</li><li>The ask</li><li>The problem</li><li>The solution</li><li>Proof</li><li>The vision</li></ol>`;

const FINAL_LEFT = `
<span class="kicker">Фінал</span>
<h3>Що сталося після шоу</h3>
<p>Ви приймали рішення по кожній компанії. Ось чим усе закінчилося.</p>
<div class="fact"><b>Scrub Daddy</b>Угода з Лорі Грейнер: $200,000 за 20%. Одна з найуспішніших історій шоу — продажі за роки обчислюються сотнями мільйонів доларів.</div>
<div class="fact"><b>Doorbot → Ring</b>Без угоди. 2018 року Amazon купує Ring — за даними Reuters, більш ніж за $1 млрд.</div>
<div class="fact"><b>Bombas</b>$200,000 за 17,5% плюс фінансування запасів від Деймонда Джона. За даними Entrepreneur — понад $1 млрд виручки за весь час і понад 100 млн речей, переданих людям у скруті.</div>
<p class="hint">Ваше рішення збіглося з рішенням акул? А з тим, що сталося потім?</p>`;


const SHARK_LEFT = `
<span class="kicker">Крок 1 · Як думає акула</span>
<h3>Вигідно чи ні?</h3>
<p>У шоу підприємець не позичає гроші — він <b>продає частину своєї компанії</b>. Щоб зрозуміти, чи це вигідна покупка, акула за хвилину перевіряє чотири речі. У кожної є назва англійською, і ці слова звучатимуть у всіх кліпах.</p>
<div class="def"><span class="term">the ask</span><span class="tr">прохання: скільки грошей і за яку частку компанії</span><i>"I'm asking for $100,000 for 10%."</i></div>
<div class="def"><span class="term">equity</span><span class="tr">частка компанії, яку отримує інвестор</span><i>10% equity — інвестор стає власником 10% бізнесу</i></div>
<div class="def"><span class="term">royalty</span><span class="tr">інший тип угоди: інвестор не бере частку, а отримує платіж з кожного проданого товару</span><i>50 cents a unit — 50 центів з кожної губки</i></div>
<div class="def"><span class="term">I'm out</span><span class="tr">«я виходжу» — так акула відмовляється інвестувати</span><i>"Great product, but for those reasons, I'm out."</i></div>
<div class="lv lv1"><b>1 · <span class="term">valuation</span> — оцінка вартості компанії</b>
<p>Скільки, на думку підприємця, коштує <u>весь</u> його бізнес. Уголос її часто не називають — вона «захована» в проханні.</p>
<div class="analogy">Як із квартирою: якщо ви продаєте 10% квартири за $10,000, ви тим самим кажете, що вся квартира коштує $100,000. Це і є valuation.</div>
<code>valuation = сума ÷ частка</code><i>$100,000 за 10% → $100,000 ÷ 0.10 = $1,000,000</i></div>
<div class="lv lv2"><b>2 · <span class="term">times sales</span> — у скільки разів оцінка більша за продажі</b>
<p>Акула порівнює valuation з тим, скільки компанія продає за рік (<span class="term">sales</span>). Простими словами: за скільки років продажів платить інвестор.</p>
<code>valuation ÷ продажі за рік</code><i>$1,000,000 ÷ $300,000 ≈ 3.3 — "three times sales"</i>
<span>Орієнтир шоу: до ~3× — можна домовлятися; 5× і більше — дорого, треба переконати, що продажі швидко ростуть.</span></div>
<div class="lv lv3"><b>3 · <span class="term">margin</span> — маржа</b>
<p>Скільки з ціни кожного товару лишається компанії, коли вона вже заплатила за виробництво (<span class="term">cost</span> — собівартість).</p>
<code>margin = (ціна − собівартість) ÷ ціна</code><i>Губка коштує $1 у виробництві, продається за $2.80 → лишається $1.80 з кожних $2.80 ≈ 64%</i></div>
<div class="lv lv4"><b>4 · <span class="term">risks</span> — ризики</b>
<p>Чи можна скопіювати продукт (<span class="term">patent</span> — патент від цього захищає)? Чи всі продажі йдуть через один магазин чи канал? Чи це товар, який продають усі (<span class="term">commodity</span>), — тоді виграє тільки найдешевший.</p></div>
<div class="purpose"><b>Навіщо це на уроці англійської?</b> У Shark Tank майже кожна репліка — про ці слова: <i>"Your valuation is ludicrous"</i>, <i>"What's your margin?"</i>, <i>"That's ten times sales"</i>. Хто не розуміє, що за ними стоїть, губить половину діалогу — навіть знаючи всі інші слова. А ще ці цифри стануть вашими аргументами, коли ви самі говоритимете англійською «in» чи «out».</div>
<p class="hint">Це орієнтири, а не закон. Акули часто платять дорожче, якщо можуть додати щось своє — магазини, телеканал, зв'язки.</p>`;

const PITCHSTRUCT_LEFT = `
<span class="kicker">Крок 2 · Структура</span>
<h3>Як влаштований пітч</h3>
<p>Пітч — це дві хвилини, за які незнайомі люди мають повірити вам і захотіти віддати гроші. Тому кожен етап робить конкретну роботу.</p>
<div class="stg"><b>1 · Who you are</b><span>Хто ви і чому саме ви. Акули інвестують у людей не менше, ніж у продукт.</span><i>Hi Sharks, I'm … from …, and I've spent ten years …</i></div>
<div class="stg"><b>2 · The ask</b><span>Скільки й за яку частку — <u>на початку</u>. Тоді акули дивляться демо, вже знаючи ціну, і подумки рахують оцінку.</span><i>I'm seeking $… in exchange for …% equity in …</i></div>
<div class="stg"><b>3 · The problem</b><span>Що зараз не так. Без проблеми продукт — цікава іграшка; з нею — відповідь на біль, за яку платять.</span><i>Most people …, but …</i></div>
<div class="stg"><b>4 · The solution</b><span>Ваше рішення — і доказ на очах. Показати переконливіше, ніж розповісти.</span><i>That's why we built … Let me show you how it works.</i></div>
<div class="stg"><b>5 · Proof</b><span>Цифри: продажі, клієнти, повторні покупки, маржа. Вони перетворюють обіцянку на бізнес.</span><i>So far, we've sold … · Our margin is …</i></div>
<div class="stg"><b>6 · The vision</b><span>Куди це росте і що зміниться з грошима акули. Інвестор купує майбутнє, а не сьогодення.</span><i>With your help, …</i></div>
<p class="hint">Етапи 3–5 можуть мінятися місцями (Аарон, наприклад, одразу йде в демо). Але прохання звучить рано, а бачення — наприкінці.</p>`;

const STEPS = [
  /* ---------------- 1 ---------------- */
  {
    id: 1, title: 'How sharks think', sub: 'Розминка · як оцінити угоду', left: SHARK_LEFT,
    how: ['Прочитайте зліва, що рахує акула і навіщо це вам як тому, хто вчить англійську.', 'A: впишіть слова за визначеннями — вони звучатимуть у кожному кліпі.', 'B: порахуйте угоду вигаданої компанії і вирішіть, дорого це чи ні.'],
    tasks: [
      { key: 'k1', phase: 'after', title: 'Key words', type: 'gaps', hints: true,
        intro: '<div class="case"><b>Що зробити.</b> Прочитайте визначення англійською і впишіть слово, яке воно описує. Усі слова — з пояснення зліва, перша літера — підказка.<span class="eg">Приклад: <i>the money an entrepreneur asks for</i> → <b>the ask</b></span></div>',
        items: [
          { label: 'the share of a company that an investor owns', s: '{0}', a: [['equity']], why: 'equity — незлічуване: 10% equity. Синонім зі статтею: a stake.' },
          { label: 'how much the whole company is worth', s: '{0}', a: [['valuation']], why: 'value (оцінювати) → valuation.' },
          { label: 'money left from each sale after the costs', s: '{0}', a: [['margin', 'profit margin']], why: 'Зазвичай у відсотках: a 60% margin.' },
          { label: 'a payment to an investor for every product sold', s: '{0}', a: [['royalty', 'a royalty']], why: 'Улюблена схема Кевіна О\'Лірі — побачите в кліпах.' },
          { label: 'what you say when you don\'t want to invest', s: '{0}', a: [["i'm out", 'im out', 'i am out']], why: 'Фраза, якою акули виходять з угоди.' }
        ] },
      { key: 'calc1', phase: 'after', title: 'Run the numbers', type: 'gaps', numeric: true, table: true,
        intro: '<div class="case"><b>Brewless</b> — концентрат холодної кави.<br>Ask: <b>$50,000 for 10%</b> · Sales last year: <b>$125,000</b> · Price: <b>$12</b> a bottle · Cost to make: <b>$4</b></div>Порахуйте три речі з пояснення зліва. Лише цифри.',
        items: [
          { label: 'Valuation — скільки «коштує» вся компанія', s: '${0}', a: [['500000', '500,000', '500k']], why: '$50,000 ÷ 0.10 = $500,000. Просячи $50,000 за 10%, засновниця каже: «моя компанія коштує півмільйона».' },
          { label: 'Скільки річних продажів у цій ціні', s: '{0} ×', a: [['4', '4.0']], why: '$500,000 ÷ $125,000 = 4: інвестор платить як за чотири роки продажів.' },
          { label: 'Margin — що лишається з кожного продажу', s: '{0} %', a: [['67', '66.7', '66', '66.67']], why: '($12 − $4) ÷ $12 ≈ 67%: з кожних $12 компанії лишається $8.' }
        ],
        then: { title: 'Your verdict', type: 'free',
          intro: 'Ви — акула. Одне-два речення англійською: дорого чи ні і чому? Спирайтеся на цифри, які щойно порахували.',
          items: [ { q: 'Brewless: $50,000 for 10%. In or out?', ph: "I'm in / out, because …", model: "I like the 67% margin, but four times sales is too expensive for a coffee brand. I'd be in if the valuation were closer to $300,000.",
            checks: [ { re: "\\b(in|out|invest)\\b", ok: 'Є рішення.', no: 'Скажіть, чи ви in, чи out.' }, { re: '\\b(because|but|if|as long as|since|so)\\b', ok: 'Є логіка (because / but / if).', no: 'Поясніть: because… / but…' }, { re: '\\d|valuation|margin|sales|times|expensive|cheap|price', ok: 'Аргумент спирається на цифри.', no: 'Згадайте хоча б одну цифру: margin, valuation або 4×.' } ] } ] } }
    ]
  },

  /* ---------------- 2 ---------------- */
  {
    id: 2, title: 'How a pitch works', sub: 'Структура пітчу', left: PITCHSTRUCT_LEFT,
    how: ['Прочитайте зліва шість етапів — і навіщо кожен потрібен.', 'A: пітч Brewless розібрано на речення. Визначте етап кожного.', 'B: чотири слабкі пітчі. Що з кожним не так?'],
    tasks: [
      { key: 'ps1', phase: 'after', title: 'Label the pitch', type: 'choose', select: true,
        options: ['Who you are', 'The ask', 'The problem', 'The solution', 'Proof', 'The vision'],
        items: [
          { q: 'Good cold brew takes 18 hours to make, so most people just don\'t bother.', a: 2, why: 'Біль, знайомий кожному, — причина, чому продукт потрібен.' },
          { q: 'With your help, Brewless will be in every office kitchen in the country.', a: 5, why: 'Масштаб і роль грошей акули — завжди в кінці.' },
          { q: 'Hi Sharks, I\'m Olena from Odesa, and I spent ten years as a barista.', a: 0, why: 'Ім\'я + досвід = чому вірити саме їй.' },
          { q: 'In the last year we sold 10,000 bottles, and 40% of our customers reorder every month.', a: 4, why: 'Продажі й повторні покупки — докази, а не обіцянки.' },
          { q: 'Today I\'m seeking $50,000 in exchange for 10% equity in Brewless.', a: 1, why: 'Формула прохання — рано, щоб акули рахували, поки слухають.' },
          { q: 'One spoon, cold water — and your coffee is ready in ten seconds. Let me show you.', a: 3, why: 'Рішення + демо на очах.' }
        ] },
      { key: 'ps2', phase: 'after', title: "What's wrong with this pitch?", type: 'choose',
        items: [
          { q: '"…and the product sells itself. Oh, and we\'re looking for $80,000 for 10%. Thank you!"', opts: ['No problem', 'The ask comes too late', 'No vision'], a: 1, why: 'Акули слухали весь пітч, не знаючи ціни. Прохання — на початку.' },
          { q: '"Our app is amazing, everyone will love it, and we\'re sure it will be huge."', opts: ['No ask', 'Too many numbers', 'No proof'], a: 2, why: 'Лише оцінки — жодної цифри. «Everyone will love it» нічого не доводить.' },
          { q: '"It has Bluetooth, 12 colours, a timer and a 3-year guarantee." (and nothing about who needs it)', opts: ['No problem', 'No vision', 'No proof'], a: 0, why: 'Список функцій без болю: незрозуміло, навіщо це купувати.' },
          { q: '"…so that\'s our product. Any questions?"', opts: ['No ask', 'No close / vision', 'No demo'], a: 1, why: 'Пітч обривається. Кінець має показати масштаб і покликати до угоди.' }
        ] }
    ]
  },

  /* ---------------- 3 ---------------- */
  {
    id: 3, title: 'The pitch', sub: 'Scrub Daddy · Clip 1', v: 'SD', start: 13, end: 122,
    how: ['Перш ніж вмикати відео, прочитайте сім ходів у завданні A — вони перемішані.', 'Увімкніть відео (1:49) і натискайте ходи в тому порядку, у якому їх робить Аарон. «Перевірити» покаже, навіщо кожен хід стоїть саме тут.', 'Після відео — B: формула прохання на слух і для інших компаній. C: як вимовляти суми й відсотки.'],
    words: [['seek', 'шукати, прагнути отримати'], ['in exchange for', 'в обмін на'], ['equity', 'частка в компанії'], ['heavy-duty', 'для важкої роботи'], ['scratch', 'дряпати'], ['QVC', 'американський телемагазин — канал, де товари продають у прямому ефірі']],
    tasks: [
      { key: 'ord', phase: 'while', title: 'Pitch anatomy', type: 'order',
        intro: 'Натискайте на ходи по черзі — з\'явиться номер. Натисніть ще раз, щоб скасувати.',
        items: [
          { t: 'Introduces himself — and his nickname.', why: 'Who you are. Ім\'я і прізвисько «daddy of the Scrub Daddy» роблять з нього обличчя бренду — акули інвестують у людину.' },
          { t: 'States the ask: amount and equity.', why: 'The ask — на 10-й секунді. Акули дивляться демо, вже знаючи ціну, і рахують оцінку подумки.' },
          { t: 'Makes one bold claim and gives the reason behind it.', why: 'Одна гучна обіцянка + причина («змінює текстуру від температури води»). Легко запам\'ятати і хочеться перевірити.' },
          { t: 'Proves the claim: hot water vs cold water, with weights.', why: 'The solution з доказом: вантажі показують різницю, яку не треба приймати на віру.' },
          { t: 'Cleans burnt food — no chemicals, no scratches.', why: 'Доказ у реальному житті покупця — і відповідь на заперечення ще до того, як їх озвучать (хімія, подряпини).' },
          { t: 'Shows the design details: the smile cleans both sides of a spoon.', why: 'Друга хвиля переваг: «усмішка» — не прикраса, а функція. Продукт не тримається на одному трюку.' },
          { t: 'Closes with a vision: a Scrub Daddy in every kitchen.', why: 'The vision: масштаб. Акули чують не «губка», а «кожна кухня у світі».' }
        ] },
      { key: 'ask', phase: 'after', title: 'The ask formula', type: 'gaps', hints: true,
        intro: 'Що саме сказав Аарон на 0:23? Допишіть на слух — можна перемотати.',
        items: [ { s: "Today I'm {0} a $100,000 investment in {1} for 10% {2} in the Scrub Daddy business.", a: [['seeking'], ['exchange'], ['equity']], why: 'Формула прохання: seeking + сума + in exchange for + частка.' } ],
        then: { title: 'Тепер ви', type: 'regex',
          intro: 'Сформулюйте прохання для двох інших компаній за тією ж формулою. Засновників Bombas двоє, тож краще We\'re…, але I\'m теж зарахується.',
          items: [
            { q: 'Bombas · $200,000 · 5%', model: "We're seeking $200,000 in exchange for 5% equity in Bombas.", re: [{ p: 'seek|asking for|looking for|raising', m: 'дієслово прохання (seeking / asking for)' }, { p: '200[,. ]?000|200k|two hundred thousand', m: 'сума $200,000' }, { p: 'in exchange for|for', m: 'in exchange for' }, { p: '5 ?%|five percent', m: 'частка 5%' }] },
            { q: 'Doorbot · $700,000 · 10%', model: "I'm seeking $700,000 in exchange for 10% equity in Doorbot.", re: [{ p: 'seek|asking for|looking for|raising', m: 'дієслово прохання' }, { p: '700[,. ]?000|700k|seven hundred thousand', m: 'сума $700,000' }, { p: 'in exchange for|for', m: 'in exchange for' }, { p: '10 ?%|ten percent', m: 'частка 10%' }] }
          ] } },
      { key: 'say', phase: 'after', title: 'Say the number', type: 'choose',
        intro: 'У торгу цифри звучать постійно — і саме на них найчастіше помиляються. Як це сказати?',
        items: [
          { q: '$700,000', opts: ['seven hundreds thousand dollars', 'seven hundred thousand dollars', 'seven hundred thousands dollars'], a: 1, why: 'Після числа hundred і thousand — без -s: two hundred, three thousand. Множина буває лише без числа: hundreds of people.' },
          { q: '$1.5M', opts: ['one comma five million', 'one and five million', 'one point five million'], a: 2, why: 'В англійській десятковий знак — крапка, і читається він point. Кома розділяє тисячі: 1,500,000.' },
          { q: '17.5%', opts: ['seventeen and half percents', 'seventeen comma five percent', 'seventeen and a half percent'], a: 2, why: '.5 природно звучить як and a half (з артиклем a). Percent після числа не має множини: 20 percent, не percents. Можна й seventeen point five percent.' },
          { q: '$2.80', opts: ['two point eighty dollars', 'two eighty', 'two dollars and eighty of cents'], a: 1, why: 'Ціни в розмові скорочують: two eighty або two dollars eighty. «Point» з грошима майже не кажуть.' }
        ] }
    ]
  },

  /* ---------------- 4 ---------------- */
  {
    id: 4, title: 'The grilling', sub: 'Scrub Daddy · Clip 2', v: 'SD', start: 119, end: 212,
    how: ['Прочитайте завдання A — це цифри, які треба почути. Заповнюйте під час перегляду.', 'Увімкніть відео (1:33). B — допишіть питання акул на слух.', 'C — сформулюйте питання самі. D — ваше рішення: in чи out.'],
    words: [['north of', 'понад, трохи більше ніж'], ['pending', 'що очікує розгляду (про патент)'], ['wholesale', 'гуртова ціна — за скільки продають магазинам'], ['capacity', 'виробнича потужність'], ['24/7', 'цілодобово'], ['retail', 'роздріб, звичайні магазини'], ['strategic partner', 'партнер, який дає не лише гроші, а й зв\'язки']],
    tasks: [
      { key: 'num1', phase: 'while', title: 'Catch the numbers', type: 'gaps', numeric: true, table: true,
        items: [
          { label: 'Supermarkets', s: '{0} in the Philadelphia area', a: [['5', 'five']] },
          { label: 'QVC', s: 'on QVC {0} times', a: [['3', 'three']] },
          { label: 'Sales', s: 'just north of ${0}', a: [['100000', '100,000', '100k']], why: 'north of = «трохи більше ніж».' },
          { label: '', s: '… in {0} months', a: [['4', 'four']] },
          { label: 'Patents', s: 'one + {0} pending', a: [['2', 'two']] },
          { label: 'Experience', s: '{0} years running a factory', a: [['18', 'eighteen']] },
          { label: 'Cost', s: 'about ${0} to make one', a: [['1', 'one', '1.00']] },
          { label: 'Price', s: 'about ${0} wholesale', a: [['2.80', '2.8']], why: 'Звучить як «two dollars and eighty cents wholesale».' }
        ] },
      { key: 'qs', phase: 'while', title: 'Investor questions', type: 'gaps', hints: true,
        intro: 'Так питають акули. Допишіть пропущені слова на слух — у деяких пропусках два слова.',
        items: [
          { s: 'Where are you {0} now?', a: [['selling this', 'selling it', 'selling them']], why: 'Present Continuous: що відбувається зараз.' },
          { s: 'What were your total {0}?', a: [['sales']] },
          { s: 'Do you have a {0} on this?', a: [['patent']] },
          { s: 'What do you {0} the hundred thousand dollars for?', a: [['need']], why: 'need sth for — «навіщо вам…»: прийменник for стоїть у кінці питання.' },
          { s: 'Why do you need to go into your own {0}?', a: [['facility']], why: 'facility — виробниче приміщення, завод.' },
          { s: "What's your {0}? What are you selling them {1}?", a: [['cost'], ['for']], why: 'selling them for — за скільки продаєте; for знову в кінці.' }
        ] },
      { key: 'qask', phase: 'after', title: 'Your turn to ask', type: 'free',
        intro: 'Ви — акула. Що ви спитаєте, щоб перевірити кожну з речей нижче? Одне питання англійською.',
        items: [
          { q: 'Чи компанія заробляє на кожній одиниці (margin)?', ph: 'What …?', model: "What's your cost, and what are you selling them for?", checks: [ { re: '\\?\\s*$', ok: 'Це питання (є знак питання).', no: 'Поставте знак питання в кінці.' }, { re: '\\b(cost|margin|price|selling .* for|make one)\\b', ok: 'Питання про собівартість і ціну — саме те.', no: 'Спитайте про cost і price: What\'s your cost…?' } ] },
          { q: 'Чи можуть продукт скопіювати конкуренти?', ph: 'Do you …?', model: 'Do you have a patent on this?', checks: [ { re: '\\?\\s*$', ok: 'Це питання.', no: 'Поставте знак питання.' }, { re: '\\b(patent|copy|protect|trademark)', ok: 'Про захист від копіювання ✓', no: 'Ключове слово — patent.' }, { re: '^(do|does|have|has|is|are|can|what|how)\\b', ok: 'Є допоміжне дієслово на початку.', no: 'Почніть з Do you have…?' } ] },
          { q: 'Чи є реальний попит на продукт?', ph: 'What …?', model: 'What are your sales to date?', checks: [ { re: '\\?\\s*$', ok: 'Це питання.', no: 'Поставте знак питання.' }, { re: '\\b(sales|sold|sell|customers|revenue)\\b', ok: 'Про продажі ✓', no: 'Спитайте про sales: What are your sales…?' } ] },
          { q: 'На що підуть ваші гроші?', ph: 'What do you …?', model: 'What do you need the money for?', checks: [ { re: '\\?\\s*$', ok: 'Це питання.', no: 'Поставте знак питання.' }, { re: '\\b(need|use|spend)\\b', ok: 'Про те, на що гроші ✓', no: 'Спробуйте: What do you need the money for?' }, { re: '\\bfor\\?\\s*$|\\bon\\?\\s*$|\\buse\\b|\\bspend\\b', ok: 'Прийменник на своєму місці.', no: 'Не забудьте for у кінці: What do you need it for?' } ] }
        ] },
      { key: 'callSD', phase: 'after', title: 'Your call: Scrub Daddy', type: 'decision', company: 'Scrub Daddy',
        facts: ['Valuation: $100,000 ÷ 10% = <b>$1,000,000</b>', 'Sales: ≈ $100,000 in 4 months → <b>≈ $300,000 a year</b> → valuation ≈ <b>3.3×</b> sales', 'Margin: ($2.80 − $1) ÷ $2.80 ≈ <b>64%</b>', 'Patent: yes · Sales: mostly one TV channel (QVC)'],
        ph: "I'm in / out, because … (use at least one number)" }
    ]
  },

  /* ---------------- 5 ---------------- */
  {
    id: 5, title: "The No's", sub: 'Scrub Daddy · Clip 3', v: 'SD', start: 200, end: 315,
    how: ['Прочитайте фрази в завданні A — це мова відмови. Пропуски заповнюєте на слух.', 'Увімкніть відео (1:55).', 'Після відео — B: акули висловлюють сумніви (objections). Напишіть, як би ви на них відповіли.'],
    words: [['buy into sth', 'повірити в (ідею)'], ['a disaster waiting to happen', 'катастрофа, яка неодмінно станеться'], ['put sth aside', 'відкласти, не брати до уваги'], ['a one-product company', 'компанія одного продукту'], ['end caps', 'торці стелажів у магазині — найдорожче місце для товару'], ['display shipper', 'картонна вітрина, в якій товар приходить у магазин']],
    tasks: [
      { key: 'no', phase: 'while', title: 'How sharks say no', type: 'gaps', hints: true,
        intro: 'Допишіть фрази на слух. Перша літера — підказка.',
        items: [
          { s: "I don't buy {0} that vision.", a: [['into']], why: 'buy into an idea — повірити в ідею.' },
          { s: "Great job today, but I don't see the retail {0}. I'm out.", a: [['vision']], why: 'Формула відмови: комплімент (great job) → сумнів → I\'m out.' },
          { s: "When sales depend on one channel, that's a disaster waiting to {0}.", a: [['happen']] },
          { s: 'OK, put {0} QVC…', a: [['aside']], why: 'put sth aside — не брати до уваги.' },
          { s: "…you're still a one-{0} company. — Not for {1}.", a: [['product'], ['long']], why: 'Not for long — коротка і впевнена відповідь на закид.' }
        ] },
      { key: 'obj', phase: 'after', title: 'Answer the objection', type: 'objection',
        intro: '<div class="case"><b>Objection</b> — заперечення, тобто сумнів акули: чому продукт може не продаватися. Нижче — чотири такі сумніви з кліпу. Ви — Аарон.<br><b>Що зробити:</b> 1) оберіть, про що сумнів; 2) напишіть відповідь у 1–2 речення за схемою <b>[визнайте сумнів фразою з кнопок] + [факт, який його знімає]</b>.<span class="eg">Приклад: «Your price is too high.» → <i>That\'s a fair point, but our sponge lasts six months, not two weeks.</i></span></div>Натисніть на фразу — вона вставиться в поле.',
        chips: ["I hear you, but…", "That's a fair point. Let me address that.", "With respect, …", "Actually, …", "Not for long —"],
        types: ['Price', 'Retail', 'One channel', 'One product'],
        items: [
          { q: 'A cheap scouring pad costs a few cents. Why would anyone pay more for foam with a face?', a: 0, rel: 'last|longer|chemical|scratch|quality|premium|value|cheap|price|cost|worth|better', relTip: 'Відповідайте про ціну: чому вона того варта (служить довше, без хімії, не дряпає).', model: "That's a fair point, but you're comparing it to the cheapest product on the shelf. Ours lasts longer and needs no chemicals." },
          { q: "It won't sell sitting on a shelf.", a: 1, rel: 'shelf|store|display|shop|retail|box|show|demo|packag', relTip: 'Відповідайте про магазин: як продукт буде продаватися на полиці (вітрина, демо).', model: "I hear you, but it won't just sit on a shelf. Our display boxes show the hot-and-cold trick right in the store." },
          { q: 'All your sales come from one TV shopping channel.', a: 2, rel: 'store|shop|retail|channel|online|walmart|supermarket|website|\\d', relTip: 'Покажіть, що каналів більше: магазини, сайт, нові мережі.', model: "Actually, that's changing — we have 3,000 stores lined up." },
          { q: "You're a one-product company.", a: 3, rel: 'product|line|new|next|more|launch|mommy|range', relTip: 'Назвіть нові продукти або лінійку.', model: "Not for long — we've got three more products ready." }
        ] }
    ]
  },

  /* ---------------- 6 ---------------- */
  {
    id: 6, title: 'Bidding war', sub: 'Scrub Daddy · Clip 4', v: 'SD', start: 313, end: 702, pause: 648,
    pausePrompt: 'Пауза. На столі дві пропозиції. Що обере Аарон? Напишіть прогноз у завданні B і дивіться далі.',
    how: ['Завдання A — заповнюйте прямо під час перегляду: і цифри, і слова, які чуєте.', 'На 10:48 відео зупиниться саме. Напишіть прогноз у B.', 'Додивіться: C — що робить кожна фраза торгу, D — порівняйте своє рішення з кроку 4 з рішенням акул.'],
    words: [['start the bidding', 'почати торги'], ['infomercial', 'довгий рекламний ролик, що продає товар з телеекрана'], ['royalty', 'платіж з кожного проданого товару'], ['in perpetuity', 'назавжди'], ['sweeten the pot', 'зробити пропозицію привабливішою'], ['recap', 'підсумувати'], ['make up your mind', 'вирішити']],
    tasks: [
      { key: 'trk', phase: 'while', title: 'Deal tracker', type: 'gaps', table: true, mixed: true, hints: true,
        intro: 'Цифри і слова на слух. Порядок — як у кліпі.',
        items: [
          { label: 'One shark (joke)', s: '$100,000 for {0}% — "let\'s start the {1} there"', a: [['50'], ['bidding']] },
          { label: 'One shark', s: '$50,000 for {0}%, if Aaron can {1} the rest from Lori', a: [['15'], ['raise']] },
          { label: 'Lori', s: '$100,000 for {0}% — she\'ll get him into an {1} right away', a: [['30'], ['infomercial']] },
          { label: 'Kevin', s: '$100,000, no equity: {0}¢ per unit until he gets $100k back, then 10¢ in {1}', a: [['50'], ['perpetuity']] },
          { label: 'Daymond', s: '"Just to {0} the pot a little bit": ${1} for 25%', a: [['sweeten'], ['150000', '150,000', '150k']] },
          { label: 'Lori', s: '"Let\'s {0}…" — Lori\'s offer: $100,000 for {1}%', a: [['recap'], ['25']] },
          { label: 'Kevin', s: '{0}¢ until he gets $100k back — and after that, {1}¢', a: [['25'], ['7.5']] },
          { label: 'Aaron', s: '"Would you {0} coming down to {1}?"', a: [['consider'], ['20']], why: 'consider + -ing — ввічлива форма торгу.' }
        ] },
      { key: 'pred1', phase: 'while', title: 'Pause & predict · 10:48', type: 'free',
        items: [ { q: 'What will Aaron do? One sentence with would and because.', ph: "I think he'd go with … because …", model: "I think he'd go with Lori, because her retail connections would be worth more than keeping all the equity.",
          checks: [ { re: "\\b(would|'d)\\b", ok: 'Є would — гіпотеза звучить як гіпотеза.', no: 'Додайте would або \'d: I think he\'d…' }, { re: '\\bbecause\\b|\\bsince\\b|\\bas\\b', ok: 'Є причина (because).', no: 'Додайте причину: …because…' }, { re: '\\b(lori|kevin|daymond|royalty|equity|deal|offer)\\b', ok: 'Названо конкретну пропозицію.', no: 'Назвіть, чию пропозицію він обере.' } ] } ] },
      { key: 'fn', phase: 'after', title: 'What does each line do?', type: 'choose', select: true,
        options: ['opens the bidding', 'sets a condition', 'makes the offer more attractive', 'sums up the offers', 'puts on time pressure', 'asks for a better deal politely'],
        items: [
          { q: 'You have to make up your mind right now.', a: 4, why: 'right now — класичний тиск часом.' },
          { q: "Let's start the bidding there.", a: 0, why: 'Жарт-«якір»: смішна цифра відкриває торг.' },
          { q: 'Would you consider coming down to 20?', a: 5, why: 'would робить прохання м\'яким — його легко прийняти.' },
          { q: '…if you can raise the rest from Lori.', a: 1, why: 'if — пропозиція діє лише за умови.' },
          { q: "Let's recap.", a: 3, why: 'recap — підсумувати все, що лежить на столі.' },
          { q: 'Just to sweeten the pot a little bit…', a: 2, why: 'sweeten — «підсолодити» пропозицію.' }
        ],
        note: 'Помітили <b>if</b> і <b>would</b>? Торг тримається на умовних реченнях — про них наступні кроки.' },
      { key: 'outSD', phase: 'after', title: 'Your call vs the sharks', type: 'outcome', ref: 'callSD',
        verdict: { in: 'Ви були на боці Лорі, Кевіна й Деймонда — вони всі хотіли в цю угоду.', out: 'Ви думали як Марк: занадто багато залежить від одного каналу продажу.' },
        result: 'Угода з Лорі Грейнер: $200,000 за 20%. Чотири акули робили пропозиції.',
        reasons: ['За: продукт з патентом, маржа ≈64%, продажі ростуть з кожним ефіром, і Лорі може додати своє — телемагазин і роздріб.', 'Проти: Марк вийшов, бо майже всі продажі — один канал (QVC) і один продукт.', 'Аарон обрав не найдешевші гроші (роялті Кевіна залишало йому всю компанію), а партнера з доступом до магазинів. Сьогодні Scrub Daddy — одна з найуспішніших історій шоу.'] }
    ]
  },

  /* ---------------- 7 ---------------- */
  {
    id: 7, title: 'The grammar of the deal', sub: 'Граматика · 1', left: GRAMMAR_LEFT,
    how: ['Прочитайте пояснення зліва: first, second, third і mixed conditional — як рівні твердості пропозиції.', 'A: визначте тип. Речення навмисно не схожі на приклади — дивіться на форми дієслів, а не на слова.', 'B: змініть рівень речення. C: розкрийте дужки.'],
    tasks: [
      { key: 'lvl', phase: 'after', title: 'Which conditional?', type: 'choose', keep: true,
        options: ['First · firm', 'Second · soft', 'Third · missed', 'Mixed · result now'],
        items: [
          { q: "If they'd listened to Kevin, they'd be paying royalties right now.", a: 3, why: "they'd listened = had listened (минуле) → they'd be paying = would be (зараз). Хитрість: 'd двічі, але означає різне." },
          { q: 'I\'d take the deal if Lori threw in her TV contacts.', a: 1, why: 'threw — past, але про гіпотезу; would take — «я б узяв».' },
          { q: 'As long as you handle the stores, the deal is yours.', a: 0, why: 'Реальна умова (as long as + present) → тверда пропозиція. if тут взагалі немає!' },
          { q: "Daymond wouldn't have invested if they hadn't cut the valuation.", a: 2, why: 'wouldn\'t have invested + hadn\'t cut — обидві частини в минулому.' },
          { q: 'If I were you, I\'d say yes.', a: 1, why: 'If I were you — класична порада через second conditional.' },
          { q: "If Scrub Daddy hadn't gone on Shark Tank, it wouldn't be in every supermarket today.", a: 3, why: 'hadn\'t gone (минуле) → wouldn\'t be … today (зараз).' },
          { q: "If they'd listened to Kevin, they'd have paid royalties for years.", a: 2, why: "Тут 'd have paid = would have paid → обидві частини в минулому." },
          { q: 'Unless the samples arrive by Friday, we\'ll cancel the order.', a: 0, why: 'unless + present → will: реальна умова.' }
        ] },
      { key: 'tf', phase: 'after', title: 'Change the level', type: 'regex',
        intro: '<div class="case"><b>Що зробити.</b> Перепишіть речення на вказаний тип. Зміст той самий — змінюються форми дієслів.<span class="eg">Приклад: «If you call me, I\'ll come.» → Second: <i>If you called me, I\'d come.</i></span></div>',
        items: [
          { q: '"If you give me 25%, I\'ll invest." → Second (м\'якше)', model: "If you gave me 25%, I'd invest.", re: [{ p: '\\bgave\\b', m: 'If + past: gave' }, { p: "\\b(would|'d) invest\\b", m: "would invest / I'd invest" }] },
          { q: '"If you give me 25%, I\'ll invest." → Third (угода не відбулася)', model: 'If you had given me 25%, I would have invested.', re: [{ p: "\\b(had|'d) given\\b", m: 'If + had given' }, { p: "\\b(would|'d) have invested|would've invested", m: 'would have invested' }] },
          { q: '"If they lower the price, we\'ll sign." → Second', model: "If they lowered the price, we'd sign.", re: [{ p: '\\blowered\\b', m: 'If + past: lowered' }, { p: "\\b(would|'d) sign\\b", m: "would sign / we'd sign" }] },
          { q: '"If they lower the price, we\'ll sign." → Third', model: 'If they had lowered the price, we would have signed.', re: [{ p: "\\b(had|'d) lowered\\b", m: 'had lowered' }, { p: "\\b(would|'d) have signed|would've signed", m: 'would have signed' }] },
          { q: '"If they lower the price, we\'ll sign." → Mixed (тоді не знизили — і ось результат зараз)', model: 'If they had lowered the price, we would be partners now.', re: [{ p: "\\b(had|'d) lowered\\b", m: 'had lowered' }, { p: "\\b(would|'d) (be|have|own|work|sell)\\b(?! signed)", m: 'would + інфінітив (наслідок зараз)' }, { p: '\\b(now|today|still)\\b', m: 'now / today — щоб було видно, що це про зараз' }] }
        ] },
      { key: 'brk', phase: 'after', title: 'Open the brackets', type: 'gaps', wide: true,
        intro: 'Нові ситуації — визначте тип і поставте правильні форми. Скорочення (I\'ll, I\'d) приймаються.',
        items: [
          { s: 'If the factory {0} (work) 24/7, we {1} (double) production next year.', a: [['works'], ["will double", "'ll double"]], why: 'First: реальний план.' },
          { s: "If I {0} (be) in Kevin's shoes, I {1} (ask) for equity, not a royalty.", a: [['were', 'was'], ["would ask", "'d ask"]], why: 'Second: уявна ситуація.' },
          { s: 'Mark {0} (invest) if Scrub Daddy {1} (have) more products back then.', a: [['would have invested', "would've invested", "'d have invested"], ['had had', "'d had"]], why: 'Third: had had — так, два had поспіль нормально.' },
          { s: 'If Jamie {0} (give away) 10% in 2013, he {1} (earn) less when Amazon bought Ring.', a: [['had given away', "'d given away"], ['would have earned', "would've earned", "'d have earned"]], why: 'Third: обидві події в минулому.' },
          { s: 'Unless the price {0} (drop), customers {1} (not / buy) it.', a: [['drops'], ["won't buy", 'will not buy']], why: 'unless + present; заперечення — в головній частині.' },
          { s: 'What {0} (you / do) if a shark {1} (offer) you a royalty deal?', a: [['would you do'], ['offered']], why: 'Second у питанні: What would you do if…' },
          { s: "If Bombas {0} (not / lower) their valuation, they {1} (not / be) partners with Daymond now.", a: [["hadn't lowered", 'had not lowered'], ["wouldn't be", 'would not be']], why: 'Mixed: минуле → зараз (now).' },
          { s: 'We {0} (ship) the order tomorrow, provided the payment {1} (arrive) today.', a: [["will ship", "'ll ship"], ['arrives']], why: 'provided + present, як після if.' }
        ] }
    ]
  },

  /* ---------------- 8 ---------------- */
  {
    id: 8, title: 'Beyond if', sub: 'Граматика · 2', left: CONDITIONS_LEFT,
    how: ['Прочитайте зліва: as long as, provided, unless, only if, otherwise — і чим від них відрізняється in case.', 'A: впишіть потрібне слово — без варіантів, з пам\'яті.', 'B: перетворіть грубу вимогу на пропозицію з умовою. C: знайдіть помилки.'],
    tasks: [
      { key: 'cw', phase: 'after', title: 'Fill in the condition', type: 'gaps', wide: true,
        intro: 'Впишіть одне слово або вираз. Подумайте: умова, «якщо не», «на випадок» чи «інакше»?',
        items: [
          { s: 'You can keep 80% of the company {0} I get a seat on the board.', a: [['as long as', 'provided', 'provided that', 'providing', 'so long as', 'on condition that', 'if']], why: 'Умова, за якої угода діє.' },
          { s: "{0} you can show me real sales, I'm not interested.", a: [['unless']], why: 'Unless = if … not: якщо не покажете продажі — мені нецікаво.' },
          { s: 'Take some samples with you {0} the buyer wants to see them.', a: [['in case']], why: 'Не умова, а запобіжник: «на випадок, якщо».' },
          { s: "Pay us back in two years. {0}, we'll take 10% of the company.", a: [['otherwise']], why: 'Otherwise = інакше; стоїть на початку окремого речення.' },
          { s: "I'll sign {0} my lawyer agrees — and not a minute before.", a: [['only if']], why: '«Лише якщо» — жорстка умова.' },
          { s: '{0} we offered you 15% instead of 20% — would you still be interested?', a: [['what if', 'suppose', 'supposing']], why: 'Пробний хід: «а якщо…?»' }
        ] },
      { key: 'dem', phase: 'after', title: 'Yes, if…', type: 'free', chips: ["I'd … if you …", 'as long as', 'provided that', 'Would you consider …ing', 'What if …?'],
        intro: '<div class="case"><b>Ситуація.</b> Акула ставить жорстку вимогу. Ви не кажете ні «так», ні «ні» — ви відповідаєте <b>умовою</b>: «так, якщо…». Конструкції — зліва.<br><b>Схема:</b> [на що ви готові] + [if / as long as / provided that] + [ваша умова].<span class="eg">Акула: «Give me 30%.» → Ви: <i>I\'d give you 30% <b>if</b> you financed the inventory.</i></span><span class="eg">Акула: «No phone calls — decide now.» → Ви: <i>We\'ll decide now, <b>as long as</b> the offer includes a line of credit.</i></span></div>Допишіть відповідь — початок уже є в полі як підказка.',
        items: [
          { q: 'Shark: "Give me 25%."', ph: "I'd agree to 25% if you …", model: "I'd agree to 25% if you helped us get into supermarkets.", checks: [ { re: "\\b(if|as long as|provided|unless|on condition)\\b", ok: 'Є умова.', no: 'Додайте умову: if / as long as / provided that…' }, { re: '\\d|percent|%', ok: 'Цифру збережено.', no: 'Назвіть, на яку частку погоджуєтесь.' } ] },
          { q: 'Shark: "Your valuation is too high. Lower it."', ph: "We'd lower it to … if you …", model: "We'd lower it to $2 million if you agreed to finance the inventory.", checks: [ { re: "\\b(if|as long as|provided|would you consider|what if)\\b", ok: 'Є умова або м\'яке питання.', no: 'Поставте умову: We\'d lower it if you…' }, { re: '\\b(lower|reduce|cut|valuation|\\d)', ok: 'Зрозуміло, на що ви погоджуєтесь.', no: 'Скажіть, до скількох знизите оцінку.' } ] },
          { q: 'Shark: "I want an answer right now."', ph: "We'll give you an answer now, as long as …", model: "We'll give you an answer now, as long as we can call our CFO first.", checks: [ { re: "\\b(if|as long as|provided|unless|only if)\\b", ok: 'Є умова.', no: 'Додайте умову: …as long as we can…' } ] },
          { q: 'Shark: "15% — that\'s my final offer."', ph: "We'd take 15%, provided that …", model: "We'd take 15%, provided that you also give us a line of credit.", checks: [ { re: "\\b(if|as long as|provided|unless|on condition)\\b", ok: 'Є умова.', no: 'Додайте умову: provided that you also…' }, { re: '15|fifteen', ok: 'Ви погоджуєтесь саме на 15%.', no: 'Згадайте 15%.' } ] }
        ] },
      { key: 'err', phase: 'after', title: 'Error hunt', type: 'errors',
        intro: 'У кожному реченні одна помилка. Перепишіть правильно.',
        items: [
          { s: "If the sharks will like the product, they'll make an offer.", a: ["If the sharks like the product, they'll make an offer.", 'If the sharks like the product, they will make an offer.'], why: 'Після if у реальній умові — present.' },
          { s: "Unless you don't sign today, the deal is off.", a: ['Unless you sign today, the deal is off.'], why: 'unless уже містить «не».' },
          { s: 'If Kevin would have offered equity, Jamie might have said yes.', a: ['If Kevin had offered equity, Jamie might have said yes.', "If Kevin'd offered equity, Jamie might have said yes."], why: 'would не ставимо в частину з if.' },
          { s: 'Would you consider to lower the price?', a: ['Would you consider lowering the price?'], why: 'consider + -ing.' },
          { s: "We'll invest provided that your sales will grow.", a: ["We'll invest provided that your sales grow.", 'We will invest provided that your sales grow.', "We'll invest provided your sales grow."], why: 'Після provided — present.' },
          { s: 'If Aaron had chosen Kevin, he would owned the whole company now.', a: ['If Aaron had chosen Kevin, he would own the whole company now.', "If Aaron had chosen Kevin, he'd own the whole company now."], why: 'Mixed: would + інфінітив без закінчень.' },
          { s: "In case you lower the valuation, I'll invest.", a: ["If you lower the valuation, I'll invest.", 'If you lower the valuation, I will invest.'], why: 'in case — «на випадок», не умова.' },
          { s: 'Lori invested two hundreds thousand dollars.', a: ['Lori invested two hundred thousand dollars.'], why: 'Після числа hundred — без -s.' }
        ] }
    ]
  },

  /* ---------------- 9 ---------------- */
  {
    id: 9, title: 'Caller ID for your front door', sub: 'Doorbot · Clip 5', v: 'DB', start: 17, end: 292,
    how: ['Прочитайте речення в завданні A — у кожному пропущене слово з пітчу Джеймі.', 'Увімкніть відео (4:35). Заповнюйте A на слух і ловіть цифри для B.', 'Після відео: C — ваше рішення по Doorbot, D — прийом «Think of it as…».'],
    words: [['ubiquitous', 'всюдисущий, поширений усюди'], ['caller ID', 'визначник номера'], ['two-way', 'двосторонній'], ['landed cost', 'собівартість з доставкою на склад'], ['retailer', 'роздрібна мережа (тут — Staples)'], ['disrupt a market', 'перевернути ринок'], ['nimble', 'гнучкий, спритний']],
    tasks: [
      { key: 'jw', phase: 'while', title: "Jamie's words", type: 'gaps', hints: true,
        intro: 'Переказ пітчу. Допишіть слово на слух. Перша літера — підказка.',
        items: [
          { s: "The doorbell is one of the most {0} technologies — and it hasn't changed since 1880.", a: [['ubiquitous']], why: 'ubiquitous — такий, що є всюди.' },
          { s: '{0} of it as caller ID for your front door.', a: [['think']], why: 'Найсильніша фраза пітчу: нове через знайоме.' },
          { s: "It's two-{0} audio and one-way video.", a: [['way']] },
          { s: 'It costs $81.83 to make, {0} in their US warehouse.', a: [['landed']] },
          { s: 'Jamie says they have no {0} competitors.', a: [['direct']], why: 'direct — уточнення, яке рятує твердження: інші відеодзвінки є, але не «для смартфона».' },
          { s: 'They want to {0} the market and give the product to everybody.', a: [['disrupt']] },
          { s: 'Technology changes — the key is to be {0} and be part of the change.', a: [['nimble']] }
        ] },
      { key: 'num2', phase: 'while', title: 'The numbers', type: 'gaps', numeric: true, table: true,
        items: [
          { label: 'Price', s: '${0} per unit', a: [['199']] },
          { label: 'Cost', s: '${0} per unit', a: [['81.83']], why: 'eighty-one eighty-three.' },
          { label: 'On the market', s: '{0} months', a: [['9', 'nine']] },
          { label: 'Sales to date', s: '${0}', a: [['1000000', '1,000,000', '1m', '1 million']] },
          { label: 'Last month', s: '${0}', a: [['250000', '250,000', '250k']] }
        ] },
      { key: 'callDB', phase: 'after', title: 'Your call: Doorbot', type: 'decision', company: 'Doorbot',
        facts: ['Valuation: $700,000 ÷ 10% = <b>$7,000,000</b>', 'Sales: $1M in 9 months → ≈ $1.3M a year → <b>≈ 5.3×</b> · but last month $250k → ≈ $3M a year → <b>≈ 2.3×</b>', 'Margin: ($199 − $81.83) ÷ $199 ≈ <b>59%</b>', 'Risk: big security companies could add the same feature'],
        ph: "I'm in / out, because … (use at least one number)" },
      { key: 'tia', phase: 'after', title: 'Think of it as…', type: 'free',
        intro: '<div class="case"><b>Прийом.</b> Новий продукт пояснюють через відомий бренд — і людина одразу розуміє, про що мова. Не описуйте продукт заново, а знайдіть знайомий аналог.<br><b>Схема:</b> Think of it as + [відомий бренд] + for + [нова сфера].<span class="eg">Додаток, що здає паркомісця у дворах → <i>Think of it as <b>Airbnb</b> for parking spaces.</i></span><span class="eg">Книжки, переказані за 15 хвилин → <i>Think of it as <b>Spotify</b> for books.</i></span></div>Тепер ви: для кожного продукту одне речення за схемою.',
        items: [
          { q: 'An app that finds you a dog walker in ten minutes.', ph: 'Think of it as [brand] for [what]', model: 'Think of it as Uber for dog walking.', checks: [ { re: '^think of it as\\b', ok: 'Формула на місці: Think of it as…', no: 'Почніть з Think of it as…' }, { re: "^think of it as (an? |the )?[\\w'&.-]+( [\\w'&.-]+){0,2} for\\b", ok: 'Коротке порівняння: [бренд] for [сфера].', no: 'Не переказуйте продукт — назвіть один знайомий бренд: «Uber for…», «Netflix for…».' }, { re: '\\b(app|service|that|which|finds|rents)\\b', neg: true, ok: 'Продукт не переказано заново — саме так.', no: 'Ви описуєте продукт ще раз. Потрібен аналог: Think of it as Uber for…' } ] },
          { q: 'A service that rents out designer dresses for one evening.', ph: 'Think of it as [brand] for [what]', model: 'Think of it as Netflix for your wardrobe.', checks: [ { re: '^think of it as\\b', ok: 'Формула на місці.', no: 'Почніть з Think of it as…' }, { re: "^think of it as (an? |the )?[\\w'&.-]+( [\\w'&.-]+){0,2} for\\b", ok: 'Коротке порівняння: [бренд] for [сфера].', no: 'Назвіть один знайомий бренд: «Netflix for…», «Airbnb for…».' }, { re: '\\b(service|that|which|rents|dresses for one)\\b', neg: true, ok: 'Продукт не переказано заново.', no: 'Ви описуєте продукт ще раз. Потрібен аналог.' } ] },
          { q: 'Your own idea (or something you use every day).', ph: 'Think of it as [brand] for [what]', model: 'Think of it as Duolingo for business emails.', checks: [ { re: '^think of it as\\b', ok: 'Формула на місці.', no: 'Почніть з Think of it as…' }, { re: "^think of it as (an? |the )?[\\w'&.-]+( [\\w'&.-]+){0,2} for\\b", ok: 'Коротке порівняння: [бренд] for [сфера].', no: 'Схема: Think of it as [бренд] for [сфера].' } ] }
        ] }
    ]
  },

  /* ---------------- 10 ---------------- */
  {
    id: 10, title: 'The offer he refused', sub: 'Doorbot · Clip 6', v: 'DB', start: 417, end: 565, pause: 517,
    pausePrompt: 'Пауза. Кевін — остання акула. Візьме Джеймі гроші чи піде ні з чим? Прогноз — у завданні A.',
    how: ['Увімкніть відео (2:28). На 8:37 воно зупиниться — напишіть прогноз у A.', 'Додивіться. B: що це за угоди — частка, роялті чи борг. C: слова з переговорів на слух.', 'D: порівняйте своє рішення з кроку 9 з тим, що сталося.'],
    words: [['take stock', 'оцінити ситуацію'], ['recoup', 'повернути вкладені гроші'], ['factoring capital', 'гроші під майбутні продажі'], ['venture debt', 'венчурний кредит'], ['an equity kicker', 'частка як бонус до позики'], ['commensurate with', 'співмірний з'], ['decline', 'відхилити']],
    tasks: [
      { key: 'pred2', phase: 'while', title: 'Pause & predict · 8:37', type: 'free',
        items: [ { q: 'Will Jamie take the deal? Why?', ph: "I think he will / won't, because …", model: "I don't think he'll take it — a royalty on every sale would take the cash he needs to grow.",
          checks: [ { re: "\\b(will|won't|'ll|would|wouldn't|'d)\\b", ok: 'Є прогноз (will / would).', no: 'Сформулюйте прогноз: I think he will / won\'t…' }, { re: '\\bbecause\\b|\\bsince\\b|—|-', ok: 'Є причина.', no: 'Додайте причину: because…' } ] } ] },
      { key: 'dt', phase: 'after', title: 'Royalty, equity or debt?', type: 'choose', keep: true,
        options: ['Equity', 'Royalty', 'Debt', 'Hybrid'],
        intro: '<b>Equity</b> — частка компанії. <b>Royalty</b> — платіж з кожного продажу. <b>Debt</b> — позика під відсоток. <b>Hybrid</b> — поєднання.',
        items: [
          { q: 'Kevin to Jamie: $700,000 — 10% of sales until repaid, then 7%, plus 5% of the company.', a: 3, why: 'Роялті + частка = hybrid.' },
          { q: 'A bank: $200,000 at 9% a year, repaid in three years.', a: 2, why: 'Позика під відсоток.' },
          { q: 'Lori to Aaron: $200,000 for 20% of the company.', a: 0, why: 'Класична частка.' },
          { q: "Jamie's counter: $700,000 at 10% interest, plus 3% of the company.", a: 3, why: 'Борг + equity kicker = hybrid.' },
          { q: 'Kevin to Aaron: $100,000, no equity — 50¢ per unit until repaid, then 10¢ forever.', a: 1, why: 'Платіж з кожної одиниці, без частки.' }
        ],
        then: { title: 'Why did Jamie say no?', type: 'free',
          items: [ { q: 'Explain in one or two sentences.', ph: 'He said no because …', model: 'He said no because a royalty would take part of every sale forever, while a loan is cheaper and can be paid back.', checks: [ { re: '\\bbecause\\b|\\bsince\\b|\\bas\\b', ok: 'Є причина.', no: 'Почніть з He said no because…' }, { re: 'royalt|every sale|sales|forever|perpetuity|cash', ok: 'Ви назвали проблему роялті.', no: 'Ключ — роялті з кожного продажу забирає гроші назавжди.' }, { re: 'loan|debt|interest|pay (it )?back|cheaper', ok: 'Ви згадали альтернативу — позику.', no: 'Джеймі порівнює роялті з позикою (interest, pay back).' } ] } ] } },
      { key: 'ng', phase: 'after', title: 'Words from the negotiation', type: 'gaps', hints: true,
        intro: 'Допишіть на слух. Перша літера — підказка.',
        items: [
          { s: "Let's take {0} of what's happened here.", a: [['stock']], why: 'take stock — зупинитися й оцінити ситуацію.' },
          { s: 'The royalty drops to 7% after I {0} the $700,000.', a: [['recoup']], why: 'recoup — повернути вкладене.' },
          { s: "It's not {0} with the risk I'm taking.", a: [['commensurate']] },
          { s: "The interest is cheaper — I can pay you {0}.", a: [['back']] },
          { s: "Respectfully, Mr. Wonderful, we're going to {0}.", a: [['decline']], why: 'Respectfully + decline — ввічлива, але тверда відмова.' }
        ] },
      { key: 'outDB', phase: 'after', title: 'Your call vs the sharks', type: 'outcome', ref: 'callDB',
        verdict: { in: 'Ви побачили те, чого не побачили акули, — і, як виявилося, мали рацію.', out: 'Ви погодилися з чотирма акулами. Ризик був реальний — але компанія виявилася історією на мільярд.' },
        result: 'Без угоди. Чотири акули вийшли, від роялті Кевіна Джеймі відмовився.',
        reasons: ['Проти: оцінка $7 млн — понад 5× продажів за рік; акули не бачили, як компанія виросте до $80–90 млн, і боялися, що великі гравці додадуть таку ж функцію.', 'Джеймі вважав, що роялті з кожного продажу задушить ріст.', 'Що сталося: Doorbot перейменували на Ring, і 2018 року його купив Amazon — за даними Reuters, більш ніж за $1 млрд. Про це — наступний крок.'] }
    ]
  },

  /* ---------------- 11 ---------------- */
  {
    id: 11, title: 'The one that got away', sub: 'Граматика · 3', left: RING_LEFT,
    how: ['Прочитайте зліва, що сталося з Doorbot, і три схеми.', 'A: перекладіть шість речень.', 'B: напишіть про власне рішення в минулому — «Перевірити» покаже, чи правильна конструкція.'],
    tasks: [
      { key: 'tr', phase: 'after', title: 'Translate', type: 'regex',
        intro: 'Перевірка шукає правильну конструкцію — інші слова можуть відрізнятися.',
        items: [
          { q: 'Якби акули інвестували в Doorbot, вони зараз були б набагато багатшими.', model: 'If the sharks had invested in Doorbot, they would be much richer now.', re: [{ p: "had invested|'d invested", m: 'had invested (минуле)' }, { p: "would be|'d be", m: 'would be (зараз)' }] },
          { q: 'Якби Джеймі тоді погодився на роялті, він платив би Кевіну частку з кожного продажу.', model: 'If Jamie had accepted the royalty, he would have paid Kevin a share of every sale.', re: [{ p: "had (accepted|agreed|taken|said)|'d (accepted|agreed|taken|said)", m: 'had + V3' }, { p: "would have|would've|'d have", m: 'would have + V3' }] },
          { q: 'Якби Джеймі не був таким упертим, він, можливо, взяв би ту угоду.', model: "If Jamie weren't so stubborn, he might have taken the deal.", re: [{ p: "weren't|wasn't|were not|was not", m: "weren't (риса характеру зараз)" }, { p: "might have|could have|would have|might've|would've", m: 'might have + V3' }] },
          { q: 'Ми підпишемо, лише якщо ви профінансуєте товарні запаси.', model: "We'll sign only if you finance the inventory.", re: [{ p: 'only if|as long as|provided', m: 'only if' }, { p: 'finance(?!d)', m: 'finance (present після only if)' }] },
          { q: 'Якби ви знизили оцінку, я б інвестував.', model: "If you lowered your valuation, I'd invest.", re: [{ p: 'lowered|reduced|cut', m: 'If + past: lowered' }, { p: "would invest|'d invest", m: 'would invest' }] },
          { q: 'Якщо продажі не зростуть, нам доведеться шукати інших інвесторів.', model: "Unless sales grow, we'll have to look for other investors.", re: [{ p: "unless sales (grow|go up|increase)|if sales (don't|do not) (grow|go up|increase)", m: 'Unless sales grow / If sales don\'t grow' }, { p: "'ll have to|will have to", m: 'will have to' }] }
        ] },
      { key: 'own', phase: 'after', title: 'Your own "what if"', type: 'free',
        intro: 'Три речення про ваші рішення в минулому — робота, переїзд, навчання, покупка.',
        items: [
          { q: 'Минуле → минуле (third)', ph: 'If I had …, I would have …', model: "If I hadn't taken that job in 2021, I would never have met my business partner.", checks: [ { re: "\\bif\\b.*\\b(had|hadn't|'d)\\b", ok: 'If + had V3 ✓', no: 'У частині з if потрібно had + V3: If I had taken…' }, { re: "\\b(would|wouldn't|might|could|'d)( not| never)? have\\b|would've|wouldn't've", ok: 'would have + V3 ✓', no: 'У головній частині — would have + V3.' } ] },
          { q: 'Минуле → зараз (mixed)', ph: 'If I had …, I would … now', model: "If I had started English earlier, I would feel more confident at work now.", checks: [ { re: "\\bif\\b.*\\b(had|hadn't|'d)\\b", ok: 'If + had V3 ✓', no: 'У частині з if — had + V3.' }, { re: "\\b(would|wouldn't|might|could|'d)( not| never)? (?!have\\b)\\w+", ok: 'would + інфінітив (наслідок зараз) ✓', no: 'Наслідок зараз — would + інфінітив, без have.' } ] },
          { q: 'Зараз → минуле (mixed)', ph: "If I weren't …, I would have …", model: "If I weren't so cautious, I would have invested in that start-up.", checks: [ { re: "\\bif (i|he|she|we|they|you)( really)? (were|weren't|was|wasn't|didn't|did|had|knew|lived|spoke)\\b", ok: 'If + past (риса чи стан зараз) ✓', no: 'Опишіть теперішній стан: If I weren\'t so…' }, { re: "\\b(would|wouldn't|might|could|'d)( not| never)? have\\b|would've", ok: 'would have + V3 ✓', no: 'Наслідок у минулому — would have + V3.' } ] }
        ] }
    ]
  },

  /* ---------------- 12 ---------------- */
  {
    id: 12, title: 'Is the valuation ludicrous?', sub: 'Bombas · Clip 7', v: 'BO', start: 163, end: 630, pause: 433,
    pausePrompt: 'Пауза. Залишився один інвестор, і він питає про нову оцінку. Що б ви запропонували? Напишіть у завданні C.',
    how: ['До перегляду — A: цифри Bombas. Ваше рішення: in чи out?', 'Увімкніть відео (7:47). Відмічайте ходи переговорів у B. На 7:13 пауза — напишіть пропозицію в C.', 'Після відео: D — слова з кліпу, E — порівняйте своє рішення з рішенням акул.'],
    words: [['ludicrous', 'безглуздий, смішний'], ['a commodity', 'масовий товар'], ['market share', 'частка ринку'], ['word of mouth', 'сарафанне радіо'], ['proof of concept', 'доказ, що ідея працює'], ['customer acquisition', 'залучення клієнтів (реклама)'], ['plateau', 'вийти на плато'], ['CFO', 'фінансовий директор'], ['be on the hook', 'відповідати (фінансово)']],
    tasks: [
      { key: 'callBO', phase: 'before', title: 'Your call: Bombas', type: 'decision', company: 'Bombas',
        facts: ['Ask: $200,000 for 5% → valuation <b>$4,000,000</b>', 'Sales: $450,000 in 9 months → ≈ $600,000 a year → <b>≈ 6.7×</b> · founders expect $1.1M this year → <b>≈ 3.6×</b>', 'Margin after the donated pair: <b>≈ 54%</b> on a $9 product', 'Online only · growth has plateaued · socks are a commodity'],
        ph: "I'm in / out, because … (use at least one number)" },
      { key: 'mv', phase: 'while', title: 'Name the move', type: 'choose', select: true,
        intro: '<b>Anchor</b> — перша цифра · <b>Reality check</b> — «так не буває» · <b>Walk away</b> — вихід · <b>Concession</b> — поступка · <b>Counteroffer</b> — зустрічна пропозиція · <b>Sweetener</b> — бонус · <b>Meet in the middle</b> — компроміс · <b>Deadline pressure</b> — «вирішуйте зараз».',
        options: ['Anchor', 'Reality check', 'Walk away', 'Concession', 'Counteroffer', 'Sweetener', 'Meet in the middle', 'Deadline pressure'],
        items: [
          { q: 'The founders open with $200,000 for 5% — a $4 million valuation.', a: 0, why: 'Перша цифра задає рамку всього торгу.' },
          { q: 'One shark calls the valuation ludicrous and says he would forbid anyone to invest at that price.', a: 1 },
          { q: 'Shark after shark: "For those reasons, I\'m out."', a: 2 },
          { q: 'With one shark left, the founders cut their valuation in half: $200,000 for 10%.', a: 3, why: 'Поступка: $4M → $2M.' },
          { q: 'Daymond: $200,000 for 20% — and he will also finance the inventory.', a: 5, why: 'Фінансування запасів — бонус понад гроші.' },
          { q: 'The founders: $200,000 for 15%, plus a $200,000 line of credit.', a: 4 },
          { q: 'Daymond: 17.5%, financing the inventory, no line of credit.', a: 6, why: '17.5% — рівно посередині між 15 і 20.' },
          { q: 'They want to call their CFO. Daymond says no — he wants the answer now.', a: 7 }
        ] },
      { key: 'offer', phase: 'while', title: 'Pause · your offer · 7:13', type: 'free',
        items: [ { q: 'What would you offer Daymond? Use if or would.', ph: "We'd be willing to … if …", model: "We'd be willing to go to 10% if you joined us as an active partner.",
          checks: [ { re: "\\b(if|would|'d|as long as|provided|what if)\\b", ok: 'Є умова або would.', no: 'Додайте if або would: We\'d be willing to…' }, { re: '\\d', ok: 'Є конкретна цифра.', no: 'Назвіть цифру: 10%, $200,000…' } ] } ] },
      { key: 'bw', phase: 'after', title: 'Words from the clip', type: 'gaps', hints: true,
        intro: 'Допишіть на слух. Перша літера — підказка.',
        items: [
          { s: 'A $4 million valuation for socks is {0}.', a: [['ludicrous']] },
          { s: 'Socks are a total {0} — everyone sells them.', a: [['commodity']] },
          { s: 'We spent nothing on ads: all our sales came from word of {0}.', a: [['mouth']] },
          { s: 'Word of mouth was our proof of {0}.', a: [['concept']] },
          { s: 'Our month-to-month growth has {0} this year.', a: [['plateaued']] },
          { s: "I'll try to meet you somewhere in the {0}.", a: [['middle']] },
          { s: "I'm financing the goods — I'm already on the {0}.", a: [['hook']] }
        ] },
      { key: 'outBO', phase: 'after', title: 'Your call vs the sharks', type: 'outcome', ref: 'callBO',
        verdict: { in: 'При $4 млн усі акули вийшли — Деймонд зайшов, лише коли оцінку знизили вдвічі. За яку ціну ви б зайшли?', out: 'Ви з більшістю акул: $4 млн — забагато. Але при оцінці ≈ $1,1 млн Деймонд погодився.' },
        result: 'Угода з Деймондом Джоном: $200,000 за 17,5% плюс фінансування товарних запасів.',
        reasons: ['Проти: оцінка ≈ 6–7× продажів, шкарпетки — масовий товар, ріст на плато, а з $9 продукту лишається мало грошей на кожного клієнта.', 'За: засновники знизили оцінку вдвічі, а Деймонд — людина з модної індустрії, який може додати виробництво і запаси.', 'Що далі: за даними Entrepreneur, Bombas має понад $1 млрд виручки за весь час і передав понад 100 млн речей людям у скруті.'] }
    ]
  },

  /* ---------------- 13 ---------------- */
  {
    id: 13, title: 'Vocabulary workout', sub: 'Лексика', left: '__VOCAB__',
    how: ['Зліва — ключова лексика уроку. Прочитайте, потім закрийте її подумки.', 'A: впишіть дієслово, яке «дружить» з іменником. B: утворіть потрібну форму слова.', 'C: оберіть слово, яке підходить за змістом.'],
    tasks: [
      { key: 'col', phase: 'after', title: 'Collocations', type: 'gaps', hints: true,
        intro: '<div class="case"><b>Що зробити.</b> Впишіть дієслово, яке англійською вживають саме з цим словом. Переклад справа — підказка, перша літера — теж.<span class="eg">Приклад: ___ an offer — зробити пропозицію → <b>make</b> (не do!)</span></div>',
        items: [
          { s: '{0} your investment — повернути вкладене', a: [['recoup', 'recover']] },
          { s: '{0} a plateau — вийти на плато', a: [['hit', 'reach']] },
          { s: '{0} up 20% of your company — віддати частку', a: [['give']] },
          { s: '{0} the deal — зробити угоду привабливішою', a: [['sweeten']] },
          { s: '{0} traction — набрати обертів', a: [['gain', 'get']] },
          { s: '{0} a bidding war — розпалити війну ставок', a: [['spark', 'start']] },
          { s: '{0} the inventory — профінансувати запаси', a: [['finance']] },
          { s: '{0} a counteroffer — зробити зустрічну пропозицію', a: [['make']] }
        ] },
      { key: 'wf', phase: 'after', title: 'Word building', type: 'gaps',
        intro: '<div class="case"><b>Що зробити.</b> Від слова-основи утворіть нове слово. Яка частина мови і яке значення потрібні — написано в рядку.<span class="eg">Приклад: <b>grow</b> (дієслово «рости») → іменник «ріст» → <b>growth</b></span></div>',
        items: [
          { label: 'value (дієслово «оцінювати») → іменник «оцінка вартості компанії»', s: '{0}', a: [['valuation']], why: '-ation: value → valuation. Але invest → investment: суфікс краще запам\'ятовувати разом зі словом.' },
          { label: 'scale (дієслово «масштабувати») → прикметник «який можна масштабувати»', s: '{0}', a: [['scalable']], why: '-able = «який можна…»: scale → scalable.' },
          { label: 'disrupt (дієслово «перевертати, ламати») → прикметник «який перевертає ринок»', s: '{0}', a: [['disruptive']], why: '-ive: disrupt → disruptive.' },
          { label: 'compete (дієслово «конкурувати») → іменник «конкурент»', s: '{0}', a: [['competitor']], why: '-or — людина або компанія, яка це робить.' },
          { label: 'profit (іменник «прибуток») → прикметник «прибутковий»', s: '{0}', a: [['profitable']], why: '-able: profit → profitable.' },
          { label: 'invest (дієслово «інвестувати») → іменник «інвестор» (людина)', s: '{0}', a: [['investor']], why: '-or: invest → investor; а сама інвестиція — investment.' }
        ] },
      { key: 'rw', phase: 'after', title: 'The right word', type: 'choose',
        items: [
          { q: 'Lori took a 20% ___ in the company.', opts: ['equity', 'stake', 'share price'], a: 1, why: 'a stake — злічуване; equity — без артикля.' },
          { q: 'Revenue minus all costs is ___.', opts: ['margin', 'wholesale', 'profit'], a: 2, why: 'profit — сума; margin — відсоток від ціни.' },
          { q: 'They sell it for $2.80 ___; in shops it costs $9.99.', opts: ['retail', 'wholesale', 'royalty'], a: 1, why: 'Ціна для магазинів — wholesale.' },
          { q: "Kevin wants 50 cents a unit — that's a ___.", opts: ['royalty', 'stake', 'valuation'], a: 0, why: 'Платіж з кожної одиниці.' },
          { q: 'A bank loan costs you ___, not equity.', opts: ['margin', 'interest', 'revenue'], a: 1, why: 'interest — відсотки за позикою.' },
          { q: 'Four sharks ___ Doorbot.', opts: ['passed out', 'passed by', 'passed on'], a: 2, why: 'pass on sth — відмовитися.' }
        ] }
    ]
  },

  /* ---------------- 14 ---------------- */
  {
    id: 14, title: 'Your turn in the tank', sub: 'Фінальне завдання', left: PITCH_LEFT,
    how: ['Подивіться на мовний чекліст зліва.', 'A: напишіть пітч за шістьма етапами (≈130–180 слів). Ідея будь-яка: стартап, проєкт на роботі, бюджет для команди. «Перевірити» розбере кожен етап.', 'B: відповідайте на питання акул і зробіть зустрічну пропозицію.'],
    tasks: [
      { key: 'pitch', phase: 'after', title: 'Your pitch', type: 'pitch',
        steps: [
          { k: 'who', label: '1 · Who you are', ph: "Hi Sharks, I'm … from …, and I'm the founder of …", checks: [ { re: "\\b(i'm|i am|my name is|we're|we are)\\b", ok: 'Представились.', no: 'Почніть з I\'m … / My name is …' } ] },
          { k: 'ask', label: '2 · The ask', ph: "Today I'm seeking … in exchange for …% equity in …", checks: [ { re: '\\bseek|\\basking for|\\braising\\b|\\blooking for', ok: 'Є прохання.', no: 'Скажіть, що просите: I\'m seeking…' }, { re: '\\d', ok: 'Є сума.', no: 'Назвіть суму.' }, { re: '%|percent', ok: 'Є частка.', no: 'Назвіть частку: …% equity.' }, { re: 'in exchange for', ok: 'in exchange for ✓', no: 'Формула: in exchange for …% equity.' } ] },
          { k: 'problem', label: '3 · The problem', ph: 'Most people who … still …', checks: [ { re: "\\b(but|still|most|problem|hard|can't|don't|no one|nobody|waste|struggle)\\b", ok: 'Є біль / проблема.', no: 'Опишіть, що зараз не так: Most people…, but…' } ] },
          { k: 'solution', label: '4 · The solution', ph: "That's why we built … Think of it as …", checks: [ { re: "\\b(that's why|so we|we built|we created|we made|our)\\b", ok: 'Є рішення.', no: 'Покажіть рішення: That\'s why we built…' }, { re: 'think of it as', ok: 'Є «Think of it as…»', no: 'Додайте порівняння: Think of it as…' } ] },
          { k: 'proof', label: '5 · Proof', ph: 'In the last … months, we have … · Our margin is …', checks: [ { re: '\\d', ok: 'Є цифри.', no: 'Без цифр доказу немає — додайте хоча б одну.' } ] },
          { k: 'vision', label: '6 · The vision', ph: 'With your help, …', checks: [ { re: "\\b(will|'ll|with your help|imagine|every)\\b", ok: 'Є бачення майбутнього.', no: 'Покажіть масштаб: With your help, we\'ll…' } ] }
        ],
        model: "Hi Sharks, I'm Marta from Lviv, and I'm the founder of Second Draft. Today I'm seeking $60,000 in exchange for 12% equity in my company. Millions of professionals write in English every day — emails, reports, proposals — and most of them have no one to check their work. Grammar apps fix commas, but they don't tell you that your email sounds rude. That's why we built Second Draft: real editors who return your text in two hours, with comments on tone. Think of it as a personal editor in your pocket. In the last eight months, we've edited over 9,000 texts for 600 paying clients, and 70% of them come back every month. Our margin is 48%. With your help, we'll move from emails to full business reports and bring our first corporate clients on board. Sharks, who's ready to edit the future with me?" },
      { key: 'sq', phase: 'after', title: 'The sharks ask', type: 'free',
        items: [
          { q: 'What are your sales to date?', ph: 'So far, we have …', model: "So far, we've done $96,000 in sales, and last month alone was $14,000.", checks: [ { re: '\\d', ok: 'Є цифра.', no: 'Відповідь на це питання — завжди цифра.' } ] },
          { q: 'Why are you worth that much?', ph: "We're worth … because …", model: "Because 70% of our clients pay every month. If we keep that, we'll triple revenue next year.", checks: [ { re: '\\bbecause\\b|\\bsince\\b', ok: 'Є аргумент (because).', no: 'Поясніть: because…' }, { re: '\\d', ok: 'Аргумент з цифрою.', no: 'Підкріпіть цифрою.' } ] },
          { q: 'What do you need the money for?', ph: "We'll use the money to …", model: 'Two things: hiring three more editors and building a team plan for companies.', checks: [ { re: '\\b(to|for|on)\\b', ok: 'Є конкретна мета.', no: 'Скажіть, на що: to hire… / for…' } ] },
          { q: 'A shark offers $60,000 for 30%. Your counteroffer:', ph: 'Would you consider …', model: "Would you consider 20%? We'd also give you a seat on our advisory board.", checks: [ { re: "would you consider|how about|what if|we'd|we would|if you", ok: 'Зустрічна пропозиція звучить ввічливо.', no: 'Спробуйте: Would you consider…? / What if…?' }, { re: '\\d', ok: 'Є ваша цифра.', no: 'Назвіть свою цифру.' } ] }
        ] }
    ]
  },

  /* ---------------- 15 ---------------- */
  {
    id: 15, title: 'Final round', sub: 'Підсумок', left: FINAL_LEFT,
    how: ['Зліва — що сталося з трьома компаніями.', 'A: дванадцять питань на все, що було в уроці.', 'B: відмітьте, що ви тепер умієте.'],
    tasks: [
      { key: 'quiz', phase: 'after', title: 'Quiz', type: 'choose', quiz: true },
      { key: 'chk', phase: 'after', title: 'I can…', type: 'checklist' }
    ]
  }
];
