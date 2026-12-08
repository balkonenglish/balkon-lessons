/* =========================================================
   SAY LESS, MEAN MORE — steps
   ========================================================= */

/* ---------- explanation panels ---------- */
const INTRO_LEFT = `
<span class="kicker">Про фільм</span>
<h3>Love Actually (2003)</h3>
<p>Різдвяна комедія Річарда Кертіса: десять історій, п’ять тижнів до Різдва, Лондон. Прем’єр-міністр, письменник, вдівець, рок-зірка, подружжя з двадцятирічним стажем — усі закохуються, ревнують і намагаються щось сказати.</p>
<p>Нам цікаве саме це «намагаються». Герої майже ніколи не кажуть прямо, що відчувають. Вони жартують, применшують, відмовчуються — і їх усе одно розуміють. Так працює британська англійська.</p>
<h4>Ключове слово уроку</h4>
<div class="def"><span class="term">understatement</span><span class="tr">применшення: сказати менше, ніж маєш на увазі</span><i>«Well, that's a bit annoying» — про скасований рейс після шести годин очікування.</i></div>
<div class="analogy">Уявіть регулятор гучності. Почуття — на десятці, а голос — на трійці. Решту співрозмовник домальовує сам. І саме тому чує.</div>
<h4>Навіщо британцям це</h4>
<ul class="chk">
  <li><b>Ввічливість</b><i>Пряме «ні» звучить як удар. «I'm not sure that's quite right» — те саме «ні», тільки м’яке.</i></li>
  <li><b>Гумор</b><i>Чим більша катастрофа, тим смішніше звучить «a bit of a problem».</i></li>
  <li><b>Захист</b><i>Не показати, як сильно тобі не байдуже. Це побачите в Марка.</i></li>
</ul>
<h4>Як це читати</h4>
<table class="mini">
  <tr><td>Not bad.</td><td>Добре, навіть дуже.</td></tr>
  <tr><td>I'll bear it in mind.</td><td>Я забуду про це за п’ять хвилин.</td></tr>
  <tr><td>It's not ideal.</td><td>Це проблема.</td></tr>
  <tr><td>That's an interesting idea.</td><td>Мені не подобається.</td></tr>
</table>
<div class="purpose"><b>Навіщо це вам</b>У листах і на дзвінках найважливіше часто сховане в наймʼякшому реченні. Хто не чує «a bit of a concern», пропускає справжню проблему. А хто вміє так говорити сам, може тиснути, відмовляти й зізнаватися, не руйнуючи стосунків.</div>`;

const REQ_LEFT = `
<span class="kicker">Граматика і формулювання</span>
<h3>Polite pressure</h3>
<p>Гаррі в Selfridges увесь час ввічливий — і саме тому програє. Тиск можна посилювати, не стаючи грубим. Для цього треба знати сходинки.</p>
<div class="lv lv1"><b>1 · М’яке прохання</b><code>Would you mind + -ing?</code><code>I was wondering if you could + verb</code><span>Would you mind checking the numbers? · I was wondering if you could join the call.</span></div>
<div class="lv lv2"><b>2 · Натяк на поспіх</b><code>I'm a bit pressed for time.</code><code>Is there any chance we could…?</code><span>Is there any chance we could start now?</span></div>
<div class="lv lv3"><b>3 · Ввічлива незгода або відмова</b><code>Actually, …</code><code>I'm afraid …</code><code>I'd rather you + past</code><span>Actually, I prefer the first version. · I'm afraid Monday doesn't work. · I'd rather you didn't share it yet.</span></div>
<div class="lv lv4"><b>4 · Прямо, але цивілізовано</b><code>I need … by …, thanks.</code><span>I need the contract signed today, thanks.</span></div>
<h4>Маленькі слова, які пом’якшують</h4>
<div class="def"><span class="term">just</span><span class="tr">«просто» — робить прохання меншим, ніж воно є: Can I just pay?</span></div>
<div class="def"><span class="term">a bit · quite</span><span class="tr">применшують проблему: a bit late, quite quick</span></div>
<div class="def"><span class="term">actually</span><span class="tr">на початку речення — м’яке «взагалі-то»: так виправляють або відмовляють</span></div>
<div class="def"><span class="term">was · were</span><span class="tr">минулий час для дистанції, а не про минуле: I was wondering… · I wanted to ask…</span></div>
<h4>Граматичні пастки</h4>
<table class="mini">
  <tr><td>Would you mind <span class="x">to wait</span></td><td>Would you mind <b>waiting</b>?</td></tr>
  <tr><td>Would you mind if I…</td><td>+ минулий час: Would you mind if I <b>sat</b> here?</td></tr>
  <tr><td>I'd rather you <span class="x">don't</span></td><td>I'd rather you <b>didn't</b>.</td></tr>
  <tr><td>Відповідь на Would you mind…?</td><td><b>Not at all</b> = «звісно, без проблем». А <b>Yes</b> = «так, я проти»!</td></tr>
</table>
<div class="hint">Ввічливість — не те саме, що розмитість. Найсильніше прохання коротке, конкретне і закінчується на thanks.</div>`;

const SOFT_LEFT = `
<span class="kicker">Граматика</span>
<h3>Quite, rather, a bit</h3>
<p>Джульєтта каже про себе на відео: «I look quite pretty». Не «дуже гарна» — «досить гарна». Це британська скромність, і тримається вона на кількох маленьких словах.</p>
<h4>Шкала: від «ні» до «дуже»</h4>
<div class="scale"><span>not at all</span><span>not particularly</span><span>slightly</span><span>a bit</span><span>quite</span><span>rather</span><span>very</span></div>
<div class="def"><span class="term">a bit · slightly</span><span class="tr">трохи. З негативними або нейтральними словами</span><i>a bit late, slightly expensive, a bit cold. <span class="x">a bit nice</span> — ні. Але з порівнянням можна: a bit nicer, slightly better.</i></div>
<div class="def"><span class="term">quite</span><span class="tr">1) зі звичайними прикметниками — «досить»; 2) з абсолютними — «цілком, повністю»</span><i>quite interesting = нормально цікаво · quite sure, quite right = абсолютно · not quite ready = ще не зовсім. Порядок слів: quite a long day.</i></div>
<div class="def"><span class="term">rather</span><span class="tr">помітно; більше, ніж очікували</span><i>rather cold, rather a lot. З позитивним словом — приємне здивування: The food was rather good.</i></div>
<div class="def"><span class="term">not particularly · not exactly</span><span class="tr">заперечення через «не дуже»</span><i>not particularly helpful = зовсім не допоміг · not exactly cheap = дорого.</i></div>
<h4>Тон вирішує</h4>
<p>«Quite good» рівним тоном — «нормально». З наголосом і усмішкою — «ого, непогано». Американець, кажучи quite good, найчастіше має на увазі «дуже добре». Звідси вічні непорозуміння між ними.</p>
<div class="hint">Пастка для нас: українське «досить» звучить як комплімент. Для британця quite часто означає лише «прохідний бал».</div>`;

const TAGS_LEFT = `
<span class="kicker">Граматика</span>
<h3>Question tags</h3>
<p>Джульєтта після запису: «You've stayed rather close, haven't you?». Вона не питає — вона знає. Хвостик робить звинувачення м’яким, а мовчання — неможливим. Ще один такий хвостик почуєте в прем’єра на кроці 8.</p>
<h4>Як будувати</h4>
<div class="lv lv2"><b>Ствердне речення → заперечний хвостик, і навпаки</b><code>You've seen it, haven't you?</code><code>It isn't ready, is it?</code></div>
<div class="lv lv2"><b>Той самий допоміжний; якщо його немає — do · does · did</b><code>He works late, doesn't he?</code><code>They left early, didn't they?</code></div>
<h4>Особливі випадки</h4>
<table class="mini">
  <tr><td>I am…</td><td><b>aren't I?</b></td></tr>
  <tr><td>Let's…</td><td><b>shall we?</b></td></tr>
  <tr><td>Наказ: Open it, …</td><td><b>will you? · would you?</b></td></tr>
  <tr><td>never, hardly, no one, nothing</td><td>речення вже заперечне → хвостик ствердний: She never complains, <b>does she?</b></td></tr>
  <tr><td>There is…</td><td><b>isn't there?</b></td></tr>
  <tr><td>everyone · somebody</td><td>займенник they: Somebody saw it, <b>didn't they?</b></td></tr>
</table>
<h4>Інтонація = значення</h4>
<div class="def"><span class="term">↘ вниз</span><span class="tr">я впевнений, погодься</span><i>small talk, іронія, м’яке звинувачення</i></div>
<div class="def"><span class="term">↗ вгору</span><span class="tr">справжнє питання — я не впевнений</span><i>The shop opens at nine, doesn't it? ↗</i></div>
<div class="purpose"><b>Навіщо це вам</b>Хвостик — найбезпечніший спосіб конфронтації. Ви називаєте факт, але залишаєте людині слово. «You haven't read the brief, have you?» — і їй доведеться відповісти самій.</div>`;

const STAND_LEFT = `
<span class="kicker">Формулювання</span>
<h3>Stand your ground</h3>
<p>Промова прем’єра — готовий шаблон для ситуації, де на вас тиснуть: клієнт, керівник, партнер, орендодавець. П’ять ходів і жодної образи.</p>
<div class="stg"><b>1 · Беремо їхнє слово</b><i>You keep calling this a "small change"…</i>Сперечатися з власним словом співрозмовнику найважче.</div>
<div class="stg"><b>2 · Називаємо проблему</b><i>I fear that… · With respect, … · The thing is, …</i>М’яка рамка, тверде слово всередині.</div>
<div class="stg"><b>3 · Конкретика</b><i>three times this month · every Friday · 40 extra hours</i>Цифри замість емоцій — з цифрами не сперечаються.</div>
<div class="stg"><b>4 · Наша цінність</b><i>We may be a small team, but…</i>Самоповага без скиглення. Гумор дозволений — згадайте ліву ногу Бекхема.</div>
<div class="stg"><b>5 · Наслідок</b><i>From now on, I'll… · Going forward, we'll…</i>Майбутнє, а не помста.</div>
<h4>Приклад</h4>
<div class="analogy">Ситуація: керівник додав «короткі дзвінки» у вихідні.<br><i>You call them "quick weekend check-ins". I love that phrase — it covers all manner of sins. I fear they've become a second working week: four calls last month, each over an hour. We may be a small team, but we've shipped every release on time. From now on, I'll take weekend calls only for real emergencies.</i></div>
<h4>Чого не робимо</h4>
<ul class="chk"><li><b>you always · you never</b><i>Узагальнення — запрошення до суперечки про слово «завжди».</i></li><li><b>sorry</b><i>Ви не просите вибачення за власні межі.</i></li><li><b>образи й ярлики</b><i>Прем’єр жодного разу не назвав президента поганим — лише стосунки.</i></li></ul>`;

const CARDS_LEFT = `
<span class="kicker">Фінальне завдання</span>
<h3>Your cue cards</h3>
<p>Марк сказав найважливіше у своєму житті, не вимовивши ні слова. Секрет не в картках, а в структурі. Її можна взяти для будь-якого важливого повідомлення наприкінці року.</p>
<div class="stg"><b>1 · Вхід</b><i>Легкий жарт або «прикриття»: If anyone asks, this is a very serious email.</i></div>
<div class="stg"><b>2 · Контекст</b><i>Що було: This year…</i></div>
<div class="stg"><b>3 · Дозвіл</b><i>Рамка, яка нічого не вимагає: Just because it's almost New Year… · Without any agenda…</i></div>
<div class="stg"><b>4 · Суть</b><i>Одне речення про людину: you made… · I'm grateful… · I couldn't have…</i></div>
<div class="stg"><b>5 · Пом’якшення</b><i>Жарт або understatement після серйозного: Not bad for someone who…</i></div>
<div class="stg"><b>6 · Вихід</b><i>Happy New Year. · Merry Christmas. · Enough. Enough now.</i></div>
<h4>Кому писати</h4>
<p>Комусь реальному: колезі, команді, другові, мамі, вчителеві, клієнтові. Не обов’язково про любов — про те, що зазвичай не кажуть уголос.</p>
<div class="hint">Одна картка — одна думка, до 15 слів. Коли допишете, натисніть «Показати мої картки» — вони з’являться так, як у фільмі.</div>`;

/* ---------- steps ---------- */
const STEPS = [
  /* ---------------- 1 ---------------- */
  {
    id: 1, title: 'Say less, mean more', sub: 'Вступ', left: INTRO_LEFT,
    how: ['Прочитайте зліва, що таке understatement і навіщо британцям говорити «тихіше», ніж вони відчувають.', 'A — розшифруйте фрази. Їх немає в поясненні — орієнтуйтеся на логіку «гучність на трійці».', 'B — оберіть найбільш британську реакцію.'],
    tasks: [
      { key: 'dec', phase: 'after', title: 'Decode', type: 'choose',
        intro: 'Що людина насправді має на увазі?',
        items: [
          { q: "I'm not entirely convinced.", opts: ['Я не згоден.', 'Мене майже переконали.', 'Мені бракує однієї деталі.'], a: 0, why: 'not entirely — «не повністю» на словах, «ні» по суті. Чим м’якша обгортка, тим твердіша відмова всередині.' },
          { q: 'Perhaps we could consider other options.', opts: ['Ваша ідея не підходить.', 'У нас багато хороших варіантів.', 'Залишмо вашу ідею і додамо інші.'], a: 0, why: 'Пропозиція «розглянути інші варіанти» — ввічливий спосіб відкласти ваш.' },
          { q: "It's a bit of a challenge.", opts: ['Це серйозна проблема.', 'Це легко.', 'Це цікава гра.'], a: 0, why: 'a bit of a + проблемне слово = велика проблема, сказана спокійно.' },
          { q: 'With the greatest respect…', opts: ['Я вважаю, що ви помиляєтеся.', 'Я вами захоплююся.', 'Зараз я з вами погоджуся.'], a: 0, why: 'Чим більше поваги на початку, тим сильніша незгода далі. В парламенті це майже «ви не праві».' },
          { q: 'Not the best idea I’ve ever heard.', opts: ['Погана ідея.', 'Одна з найкращих ідей.', 'Я вже чув цю ідею.'], a: 0, why: 'Заперечення через «не найкраща» — класичне применшення: насправді погана.' }
        ] },
      { key: 'brit', phase: 'after', title: 'The most British reaction', type: 'choose',
        intro: 'Ситуація — три реакції. Яка найбільш британська?',
        items: [
          { q: 'Рейс скасували після шести годин очікування.', opts: ["Well, that's a bit annoying.", 'This is the worst day of my life!', 'I demand to speak to the manager now.'], a: 0, why: 'Катастрофа + a bit annoying. Применшення тут і жарт, і спосіб тримати обличчя.' },
          { q: 'Колега зробила блискучу презентацію.', opts: ['Not bad at all.', 'Wow, best presentation ever!!!', 'It was fine, I guess.'], a: 0, why: 'not bad at all — щира похвала британською. А «fine, I guess» — справді прохолодно.' },
          { q: 'Хтось наступив вам на ногу в метро.', opts: ['Sorry!', 'Watch where you’re going!', 'Ouch, that really hurt.'], a: 0, why: 'Відомий жарт про британців: вибачаються навіть ті, кому наступили. Sorry тут означає «нічого страшного, ми обоє незграбні».' }
        ] }
    ]
  },

  /* ---------------- 2 ---------------- */
  {
    id: 2, title: 'Would you like it gift-wrapped?', sub: 'Harry & Karen · Clip 1', v: 'WR', start: 25, end: 180, pause: 48,
    pausePrompt: 'Гаррі поспішає: дружина от-от повернеться. Що він відповість? Зробіть прогноз у завданні A, потім продовжуйте.',
    how: ['Контекст: Гаррі (Алан Рікман) — одружений бос, який захопився молодою секретаркою. У Selfridges він купує їй намисто, поки дружина відійшла.', 'A — прогноз: відео саме зупиниться на 0:48. B — під час перегляду: як Гаррі просить поквапитися і що відповідає Руфус.', 'C і D — після: як росте тиск і чому сцена смішна.'],
    words: [['Looking for anything in particular?', 'Шукаєте щось конкретне? — стандартне питання продавця'], ['gift-wrapped', 'запакований як подарунок'], ['pop sth in', 'швиденько покласти (британське розмовне)'], ['the flashiest of flashes', 'жартівливе «оком не змигнете»'], ['the work of a moment', 'справа однієї секунди (урочисто-старомодно)'], ['flourish', 'фінальний ефектний штрих'], ['a sprig of holly', 'гілочка падуба — різдвяна прикраса']],
    tasks: [
      { key: 'pr2', phase: 'before', title: 'Pause: predict', type: 'choose',
        intro: 'Руфус питає: «Would you like it gift-wrapped?» Гаррі поспішає.',
        items: [
          { q: 'Що відповість Гаррі?', opts: ['Yes, please. (і пошкодує)', "No, thanks, I'm in a hurry.", "Only if it's quick."], a: 0, why: 'Він каже «yes» — відмовитися продавцеві незручно. А Руфус сприйме «так» абсолютно буквально.' }
        ] },
      { key: 'hp', phase: 'while', title: 'Harry: polite pressure', type: 'gaps', hints: true,
        intro: 'Що каже Гаррі? Допишіть на слух. Перша літера — підказка.',
        items: [
          { s: 'Look, could we be {0} quick?', a: [['quite']], why: 'quite quick — «досить швидко». Насправді Гаррі треба «негайно», але він просить м’яко.' },
          { s: 'Could we be quite quick, {0}?', a: [['please']], why: 'Те саме прохання + please. Ввічливості не додалося — додалося тиску.' },
          { s: "{0}, I really can't wait.", a: [['actually']], why: 'actually на початку — м’яке «взагалі-то»: перша відмова від ритуалу.' },
          { s: 'Can I just {0}?', a: [['pay']], why: 'just — «просто»: прохання стискається до одного дієслова.' }
        ],
        then: { title: 'Rufus: the art of ignoring', type: 'gaps', hints: true,
          intro: 'А тепер Руфус. Його фрази підкреслено урочисті — від цього й смішно.',
          items: [
            { s: 'Let me just {0} it in the box.', a: [['pop']], why: 'pop sth in — «закинути», швидка дрібна дія. Іронія: швидко не буде.' },
            { s: 'Ready in the {0} of flashes.', a: [['flashiest']], why: 'Гра слів: in a flash — миттю; the flashiest of flashes — «у наймиттєвішу мить».' },
            { s: 'This is so much more than a {0}.', a: [['bag']], why: 'Гаррі каже, що пакет не потрібен. Руфус відповідає філософією пакування.' },
            { s: 'It is but the {0} of a moment.', a: [['work']], why: 'but тут = only (книжне). Звучить як Шекспір у відділі прикрас.' },
            { s: 'This is the final {0}.', a: [['flourish']], why: 'flourish — завершальний ефектний штрих.' }
          ] } },
      { key: 'lad', phase: 'after', title: 'The pressure ladder', type: 'order',
        intro: 'Розставте фрази Гаррі від наймʼякшої до найрізкішої — це й порядок, у якому він їх каже. Натискайте по черзі: з’явиться номер.',
        items: [
          { t: 'Could we be quite quick?', why: 'Рівень 1: прохання, ще й зі словом quite. Тиску майже не чути.' },
          { t: "Look, actually, I don't need it back. I'll just put it in my pocket.", why: 'Рівень 2: пропонує спростити — але як ідею, не як вимогу.' },
          { t: 'Could we be quite quick, please?', why: 'Рівень 2+: повтор із please. Ввічливість уже звучить як нетерпіння.' },
          { t: "Actually, I really can't wait.", why: 'Рівень 3: перше пряме «ні» ритуалу, загорнуте в actually.' },
          { t: 'Can I just pay?', why: 'Рівень 4: одне дієслово. Майже наказ.' },
          { t: 'Leave it!', why: 'Наказ без жодних пом’якшень. Британець дійшов до краю.' }
        ] },
      { key: 'fun', phase: 'after', title: 'Why is it funny?', type: 'choose',
        items: [
          { q: 'Чому Руфус не реагує на прохання Гаррі?', opts: ['Гаррі звучить так ввічливо, що Руфус чує «коли зможете», а не «негайно».', 'Руфус навмисно тягне час: здогадується, що намисто не для дружини.', 'Руфус хоче, щоб Гаррі доплатив за святкову упаковку.'], a: 0, why: 'Ввічливі формули залишають співрозмовнику вибір. Руфус цим вибором користується на повну.' },
          { q: 'Що Гаррі мав сказати на самому початку, щоб це спрацювало?', opts: ['"No wrapping, thanks — I just need to pay right now."', '"Could we perhaps be quite quick?"', '"Would you mind maybe hurrying a little bit?"'], a: 0, why: 'Чітко + ввічливо: thanks і конкретна дія. Два інші варіанти — ще більше туману.' }
        ] }
    ]
  },

  /* ---------------- 3 ---------------- */
  {
    id: 3, title: 'Polite pressure', sub: 'Граматика 1', left: REQ_LEFT,
    how: ['Прочитайте зліва чотири сходинки тиску й граматичні пастки.', 'A — визначте сходинку. B — переробіть різкі фрази. C — виправте помилки.', 'D — ваша ситуація: три повідомлення підрядникові, від м’якого до прямого.'],
    tasks: [
      { key: 'lvl', phase: 'after', title: 'Which level?', type: 'choose', keep: true,
        options: ['1 · м’яке прохання', '2 · натяк на поспіх', '3 · ввічлива відмова', '4 · прямо'],
        items: [
          { q: "Sorry, I'm on a bit of a tight schedule today.", a: 1, why: 'Нічого не просить прямо — лише натякає, що час обмежений.' },
          { q: "I'm afraid that won't work for us.", a: 2, why: "I'm afraid + won't work — класична ввічлива відмова." },
          { q: 'Would you mind sending me the file again?', a: 0, why: 'Would you mind + -ing — м’яке прохання.' },
          { q: 'Please send it now — I can’t wait any longer.', a: 3, why: 'Конкретна дія + причина без пом’якшень. Але без образ — цивілізовано.' },
          { q: "Actually, I'd prefer to keep it as it is.", a: 2, why: 'Actually + I’d prefer — незгода, загорнута у ввічливість.' },
          { q: 'I was hoping you could take a look at it.', a: 0, why: 'Минулий час (I was hoping) для дистанції — найм’якша форма.' }
        ] },
      { key: 'soft', phase: 'after', title: 'Make it softer', type: 'regex',
        intro: 'Переробіть різку фразу за поданою моделлю. Приклад: «Wait here.» + Would you mind…? → Would you mind waiting here?',
        items: [
          { q: '"Send me the report." → Would you mind…?', model: 'Would you mind sending me the report?', re: [{ p: 'would you mind \\w+ing', m: 'would you mind + -ing' }, { p: 'report', m: 'the report' }] },
          { q: '"Call me back." → I was wondering if…', model: 'I was wondering if you could call me back.', re: [{ p: "i was wondering if you (could|would|might)", m: 'I was wondering if you could' }, { p: 'call (me )?back', m: 'call me back' }] },
          { q: '"Don\'t change the design." → I\'d rather…', model: "I'd rather you didn't change the design.", re: [{ p: "(i'd|i would) rather you didn't|(i'd|i would) rather you did not", m: "I'd rather you didn't (минулий час)" }, { p: 'change', m: 'change the design' }] },
          { q: '"Can I leave early?" → Would you mind if…?', model: 'Would you mind if I left early?', re: [{ p: 'would you mind if i (left|went)', m: 'would you mind if I + минулий час (left)' }, { p: 'early', m: 'early' }] },
          { q: '"No, I can\'t come." → I\'m afraid…', model: "I'm afraid I can't make it.", re: [{ p: "(i'm|i am) afraid", m: "I'm afraid" }, { p: "can't|cannot|won't be able|not be able", m: 'сама відмова: can’t / won’t be able to' }] }
        ] },
      { key: 'fix', phase: 'after', title: 'Fix it', type: 'errors',
        intro: 'У кожному реченні одна помилка. Напишіть правильний варіант.',
        items: [
          { s: 'Would you mind to close the window?', a: ['Would you mind closing the window?'], why: 'would you mind + -ing.' },
          { s: 'I was wondering if you can help me.', a: ['I was wondering if you could help me.'], why: 'Після I was wondering — could: обидві частини «відсунуті» в минуле.' },
          { s: "I'd rather you don't call me after nine.", a: ["I'd rather you didn't call me after nine.", "I would rather you didn't call me after nine."], why: "I'd rather you + минулий час." },
          { s: 'Could you to send it today?', a: ['Could you send it today?'], why: 'Після could — дієслово без to.' },
          { s: 'Can you explain me the plan?', a: ['Can you explain the plan to me?'], why: 'explain sth to sb. Explain me — типова помилка українськомовних.' }
        ] },
      { key: 'myl', phase: 'after', title: 'Your ladder', type: 'free',
        intro: 'Підрядник обіцяв макет сайту в понеділок. Сьогодні четвер. Напишіть три повідомлення — по одному на день, з кожним тиск сильніший.',
        chips: ['just checking in', 'is there any chance', "I'm afraid", 'a bit', 'actually', 'by 3 pm today', 'thanks'],
        items: [
          { q: 'Вівторок: м’яко нагадайте.', checks: [{ re: "just|wondering|would you mind|could you|any chance|checking in", ok: 'М’яка форма прохання є.', no: 'Додайте м’яку рамку: just checking in… / Is there any chance…?' }], model: 'Hi Sam, just checking in on the mock-up — is there any chance I could see it today?' },
          { q: 'Середа: покажіть, що це вже проблема.', checks: [{ re: "i'm afraid|actually|a bit|really need|tight|behind|late|delay", ok: 'Проблему названо, але спокійно.', no: "Назвіть проблему м’яко: I'm afraid we're running a bit behind…" }], model: "I'm afraid this is starting to hold us up a bit. Could you send it by tomorrow morning?" },
          { q: 'Четвер: прямо, але без грубощів.', checks: [{ re: 'today|now|tonight|by \\d|by (noon|midday|five|six|the end of)', ok: 'Є конкретний строк.', no: 'Назвіть конкретний строк: today / by 3 pm.' }, { re: 'thanks|thank you|please', ok: 'Залишилися ввічливими.', no: 'Додайте thanks — прямо ≠ грубо.' }], model: "I need the mock-up by 3 pm today, otherwise we'll have to move the launch. Thanks." }
        ] }
    ]
  },

  /* ---------------- 4 ---------------- */
  {
    id: 4, title: 'The necklace', sub: 'Harry & Karen · Clip 2', v: 'NK', start: 0, end: 150, pause: 38,
    pausePrompt: 'Карен розгортає «особливий» подарунок. Вона бачила намисто в кишені Гаррі. Що там, на вашу думку?',
    how: ['Різдвяний вечір, діти, кожен розгортає по одному подарунку. Карен нещодавно знайшла в кишені чоловіка намисто — і вирішила, що воно для неї.', 'A — під час перегляду: допишіть фрази. Відео зупиниться на паузі.', 'B — що Карен каже і що має на увазі. C — коротке письмо.'],
    words: [['one present only each', 'кожному лише по одному подарунку'], ['the traditional scarf', 'традиційний шарф — Гаррі щороку дарує шарф'], ['slightly special', 'трошки особливий'], ['a real first', 'справжня новинка, такого ще не було'], ['emotional education', 'емоційна освіта — тут з іронією'], ['Joni Mitchell', 'канадська співачка; Карен колись сказала, що саме вона навчила її кохати']],
    tasks: [
      { key: 'nk', phase: 'while', title: 'Christmas Eve, by ear', type: 'gaps', hints: true,
        intro: 'Допишіть на слух. На паузі (0:37) перейдіть до завдання «Pause».',
        items: [
          { s: 'One present {0} each.', a: [['only']] },
          { s: 'I have, of course, brought you the {0} scarf as well…', a: [['traditional']], why: 'Шарф щороку — «традиційний». Подарунок, який нічого не означає.' },
          { s: '…but this is my other, {0} special, personal one.', a: [['slightly']], why: 'slightly special — Гаррі сам применшує. І Карен, і глядачі думають про намисто.' },
          { s: "That's a real {0}.", a: [['first']], why: 'a first — те, чого ще ніколи не було. Тобто зазвичай Гаррі нічого особливого не дарує.' },
          { s: 'To continue your emotional {0}.', a: [['education']], why: 'Жарт на згадку про Джоні Мітчелл. Але жарт стає жорстоким.' },
          { s: 'Darling, could you just make sure the kids are {0} to go?', a: [['ready']] },
          { s: "I'll be back in a {0}.", a: [['minute']] }
        ] },
      { key: 'nkp', phase: 'while', title: 'Pause: what’s inside?', type: 'choose',
        items: [
          { q: 'Що в коробці?', opts: ['Диск Джоні Мітчелл.', 'Намисто.', 'Ще один шарф.'], a: 0, why: 'Намисто дістанеться іншій. Карен розуміє все за секунду — і не каже ні слова.' }
        ] },
      { key: 'mean', phase: 'after', title: 'Says vs means', type: 'choose',
        intro: 'Що Карен каже — і що вона має на увазі?',
        items: [
          { q: '«Goodness. That’s great.» (дивлячись на диск)', opts: ['Я розчарована і зрозуміла, що намисто не для мене.', 'Я в захваті від диска.', 'Мені ніяково, що мій подарунок скромніший.'], a: 0, why: 'Ввічлива формула замість реакції. Голос рівний, обличчя — ні.' },
          { q: '«Darling, could you just make sure the kids are ready to go?»', opts: ['Мені треба побути на самоті — зараз.', 'Діти справді спізнюються.', 'Ходімо разом зберемо дітей.'], a: 0, why: 'Побутове прохання як привід вийти з кімнати й не плакати при всіх.' },
          { q: 'Чому Карен не влаштовує сцену?', opts: ['Поруч діти, і вона тримає обличчя — stiff upper lip.', 'Вона ще сподівається, що намисто подарують пізніше.', 'Вона не впевнена, що бачила саме намисто.'], a: 0, why: 'stiff upper lip — британська стриманість. Емоції — лише наодинці, під музику.' }
        ] },
      { key: 'kar', phase: 'after', title: 'Say it without saying it', type: 'free',
        intro: 'Минув тиждень. Карен говорить із Гаррі. Напишіть 2–3 речення: вона дає зрозуміти, що знає, але не кричить.',
        chips: ['I found…', 'rather lovely', "wasn't exactly", 'I wonder…', 'was it?'],
        items: [
          { q: 'Karen to Harry', checks: [{ re: 'necklace|gift|present|christmas|coat|pocket', ok: 'Є натяк на подарунок.', no: 'Натякніть на сам подарунок: the necklace, your coat pocket.' }, { re: "quite|rather|a bit|slightly|not exactly|not particularly|i wonder|curious|interesting", ok: 'Є понижене формулювання.', no: 'Додайте м’якшувач: rather / not exactly / I wonder…' }, { re: '\\?', ok: 'Є питання — Гаррі доведеться відповідати самому.', no: 'Спробуйте закінчити питанням: так тиск сильніший.' }], model: "I found a rather lovely necklace in your coat before Christmas. It wasn't exactly a CD, was it? I do wonder who's wearing it now." }
        ] }
    ]
  },

  /* ---------------- 5 ---------------- */
  {
    id: 5, title: 'I look quite pretty', sub: 'Mark & Juliet · Clip 3', v: 'QP', start: 0, end: 284, pause: 98,
    pausePrompt: 'Джульєтта знайшла касету з весілля, яку знімав Марк. Що, на вашу думку, на ній?',
    how: ['Контекст: Джульєтта щойно вийшла заміж за Пітера. Марк — найкращий друг Пітера — завжди був із нею холодним. Вона приходить до нього по запис весілля.', 'A — під час перегляду: допишіть пом’якшені фрази на слух. Відео зупиниться на 1:38.', 'B — після: що насправді означає кожна фраза.'],
    words: [['warm to sb', 'проникнутися симпатією до когось'], ['have a poke around', 'пошукати, порившись (розмовне)'], ['on the right track', 'на правильному шляху'], ['tape over sth', 'записати поверх старого запису'], ['Bingo!', 'Ось воно!'], ['self-preservation', 'самозбереження']],
    tasks: [
      { key: 'qp', phase: 'while', title: 'Softeners, by ear', type: 'gaps', hints: true,
        intro: 'Допишіть на слух. У першому пропуску два слова.',
        items: [
          { s: "Well, I'm {0} busy.", a: [['a bit']], why: 'a bit busy — ввічливе «не заходь».' },
          { s: 'I was just {0}…', a: [['passing']], why: 'I was just passing — «я тут випадково». Класичний привід зайти.' },
          { s: "I'll have a {0} around tonight, then.", a: [['poke']], why: 'have a poke around — пошукати. Марк обіцяє, щоб вона пішла.' },
          { s: "I know you've never particularly {0} to me.", a: [['warmed']], why: 'not particularly warmed to me = «я тобі не подобаюся» сказано м’яко.' },
          { s: "I'm nice, I really am, {0} from my terrible taste in pie.", a: [['apart']], why: 'apart from — «за винятком». Самоіронія, щоб зняти напругу.' },
          { s: 'Do you think we might be on the right {0}?', a: [['track']] },
          { s: "You've stayed {0} close, haven't you?", a: [['rather']], why: 'rather close + хвостик ↘ — м’яке, але точне звинувачення.' },
          { s: 'I look {0} pretty.', a: [['quite']], why: 'Британська скромність: «досить гарна».' },
          { s: 'It needs a bit of {0}.', a: [['editing']], why: 'Марк применшує: «трохи змонтувати» — про запис, де лише вона.' },
          { s: "It's a self-{0} thing.", a: [['preservation']] }
        ] },
      { key: 'qpp', phase: 'while', title: 'Pause: what’s on the tape?', type: 'choose',
        items: [
          { q: 'Що на записі?', opts: ['Майже самі крупні плани Джульєтти.', 'Уся церемонія від початку до кінця.', 'Серії серіалу поверх весілля.'], a: 0, why: 'Марк знімав не весілля — він знімав її. Холодність виявилася маскою.' }
        ] },
      { key: 'dqp', phase: 'after', title: 'Decode the softeners', type: 'choose',
        intro: 'Що насправді стоїть за кожною фразою?',
        items: [
          { q: '«I’m a bit busy.» (Марк на порозі)', opts: ['Я не хочу, щоб ти заходила.', 'У мене трохи справ, але заходь.', 'Я дуже зайнятий на роботі.'], a: 0, why: 'a bit busy — найчемніший спосіб зачинити двері.' },
          { q: '«You’ve never particularly warmed to me.»', opts: ['Ти мене не любиш.', 'Ти мене трохи любиш.', 'Ти завжди холодно вітаєшся, але любиш.'], a: 0, why: 'not particularly = «не дуже» на словах, «зовсім ні» по суті.' },
          { q: '«You’ve stayed rather close, haven’t you?»', opts: ['Ти знімав тільки мене. Чому?', 'Ти стояв близько до нас на весіллі.', 'Ти весь день тримався поруч із Пітером.'], a: 0, why: 'rather — «більше, ніж очікувалось». Хвостик ↘ — вона не питає, вона констатує.' },
          { q: '«It’s a self-preservation thing.»', opts: ['Я тримаюся від тебе подалі, щоб не страждати.', 'Я не люблю дивитися, як люди переглядають мої записи.', 'Я поспішаю, щоб не спізнитися на обід.'], a: 0, why: 'Найближче до зізнання, що Марк може сказати вголос. Решту він скаже картками.' }
        ] }
    ]
  },

  /* ---------------- 6 ---------------- */
  {
    id: 6, title: 'Quite, rather, a bit', sub: 'Граматика 2', left: SOFT_LEFT,
    how: ['Прочитайте зліва шкалу і правила. Головне: a bit — з поганим, quite — «досить» або «цілком».', 'A — оберіть слово. B — розшифруйте тон.', 'C — скажіть по-британськи. D — виправте помилки.'],
    tasks: [
      { key: 'pick', phase: 'after', title: 'Pick the softener', type: 'choose',
        items: [
          { q: 'The hotel was ___ nice.', opts: ['quite', 'a bit', 'slightly'], a: 0, why: 'nice — позитивне слово: a bit / slightly з ним не вживаємо.' },
          { q: 'This one is ___ cheaper than the other.', opts: ['a bit', 'quite', 'very'], a: 0, why: 'З порівнянням (cheaper) — a bit, slightly, much. Quite і very — ні.' },
          { q: 'It took ___ long time.', opts: ['quite a', 'a quite', 'quite'], a: 0, why: 'Порядок слів: quite a + прикметник + іменник.' },
          { q: "I'm not ___ sure what you mean.", opts: ['quite', 'a bit', 'rather'], a: 0, why: 'not quite sure — «не зовсім певен».' },
          { q: '— Are you sure? — ___ sure.', opts: ['Quite', 'A bit', 'Slightly'], a: 0, why: 'З абсолютним sure — quite = «цілком».' },
          { q: "The flat isn't ___ cheap. (= дорога)", opts: ['exactly', 'a bit', 'rather'], a: 0, why: 'not exactly cheap — іронічне «дорого».' }
        ] },
      { key: 'tone', phase: 'after', title: 'Read the tone', type: 'choose',
        intro: 'Британець говорить рівним, спокійним тоном. Що він має на увазі?',
        items: [
          { q: 'The film was quite good.', opts: ['Нормальний, але не вау.', 'Чудовий.', 'Поганий.'], a: 0, why: 'quite + звичайний прикметник рівним тоном — прохідний бал.' },
          { q: "That's quite impossible.", opts: ['Абсолютно неможливо.', 'Трохи складно.', 'Майже можливо.'], a: 0, why: 'impossible — абсолютне слово, тому quite = «цілком».' },
          { q: 'The talk was rather long.', opts: ['Задовга — втомила.', 'Ідеальної довжини.', 'Трохи закоротка.'], a: 0, why: 'rather — більше, ніж хотілося б.' },
          { q: "The new manager isn't particularly friendly.", opts: ['Він досить неприємний.', 'Він дуже дружній.', 'Він інколи дружній, інколи ні.'], a: 0, why: 'not particularly — заперечення через «не дуже». Насправді — неприємний.' }
        ] },
      { key: 'brit2', phase: 'after', title: 'Say it the British way', type: 'regex',
        intro: 'Скажіть те саме, але применшено. Приклад: «The food was awful.» → The food wasn’t exactly memorable.',
        items: [
          { q: 'The meeting was terrible.', model: "The meeting wasn't exactly a success.", re: [{ p: "not exactly|wasn't exactly|not particularly|wasn't particularly|not the best|not great|not ideal|bit of a", m: 'применшення: not exactly / not particularly / not ideal' }, { p: 'meeting', m: 'the meeting' }] },
          { q: 'This is very expensive.', model: "It's a bit on the expensive side.", re: [{ p: '\\b(a bit|rather|slightly|not exactly)\\b', m: 'a bit / rather / not exactly' }, { p: 'expensive|pricey|cheap', m: 'про ціну' }] },
          { q: 'Your plan is wrong.', model: "I'm not sure that's quite right.", re: [{ p: "not quite|isn't quite|not entirely|not sure", m: 'not quite / not entirely / not sure' }, { p: 'right|work|correct|plan', m: 'про план' }] },
          { q: "I'm extremely tired.", model: "I'm a bit tired, to be honest.", re: [{ p: '\\b(a bit|slightly|rather)\\b', m: 'a bit / slightly / rather' }, { p: 'tired|exhausted|knackered', m: 'tired' }] }
        ] },
      { key: 'fix2', phase: 'after', title: 'Fix it', type: 'errors',
        items: [
          { s: 'The party was a bit nice.', a: ['The party was quite nice.', 'The party was rather nice.'], why: 'a bit — не з позитивними прикметниками.' },
          { s: 'We waited a quite long time.', a: ['We waited quite a long time.'], why: 'quite a + adj + noun.' },
          { s: 'This laptop is quite lighter.', a: ['This laptop is a bit lighter.', 'This laptop is slightly lighter.', 'This laptop is much lighter.'], why: 'З порівнянням — a bit / slightly / much.' },
          { s: "I'm not agree exactly.", a: ["I don't exactly agree.", "I don't agree exactly."], why: "agree — дієслово: I don't agree. Not exactly ставимо після don't." }
        ] }
    ]
  },

  /* ---------------- 7 ---------------- */
  {
    id: 7, title: 'Question tags', sub: 'Граматика 3', left: TAGS_LEFT,
    how: ['Прочитайте зліва, як будувати хвостики й чому інтонація змінює зміст.', 'A — допишіть хвостики. B — значення за інтонацією.', 'C — м’яка конфронтація: факт + хвостик.'],
    tasks: [
      { key: 'tg', phase: 'after', title: 'Build the tag', type: 'gaps',
        intro: 'Допишіть хвостик (два слова). Приклад: You know him, … → don’t you.',
        items: [
          { s: "You've met Anna before, {0}?", a: [["haven't you"]] },
          { s: "She doesn't eat meat, {0}?", a: [['does she']] },
          { s: "Let's get a taxi, {0}?", a: [['shall we']], why: "Після let's — завжди shall we." },
          { s: "I'm late again, {0}?", a: [["aren't i"]], why: "I am → aren't I." },
          { s: 'He never answers emails, {0}?', a: [['does he']], why: 'never уже заперечує → хвостик ствердний.' },
          { s: 'Nothing was decided, {0}?', a: [['was it']], why: 'nothing — заперечне слово і займенник it.' },
          { s: "There's a meeting at ten, {0}?", a: [["isn't there"]] },
          { s: 'Pass me the salt, {0}?', a: [['will you', 'would you', 'could you', "won't you", 'can you']], why: 'Після наказу — will you / would you.' }
        ] },
      { key: 'into', phase: 'after', title: 'Up or down?', type: 'choose',
        intro: 'Стрілка — напрямок інтонації. Що означає хвостик?',
        items: [
          { q: "It's freezing today, isn't it? ↘", opts: ['Small talk: я не питаю, я пропоную погодитись.', 'Я справді не знаю, яка надворі погода.'], a: 0, why: 'Хвостик ↘ у small talk — запрошення до розмови, а не питання.' },
          { q: 'You told her, didn’t you? ↘ (холодно)', opts: ['Звинувачення: я знаю, що ти розповів.', 'Справжнє питання.'], a: 0, why: '↘ + холодний тон — це констатація. Людині лишається тільки визнати.' },
          { q: 'The deadline is Friday, isn’t it? ↗', opts: ['Я не впевнений і перепитую.', 'Я впевнений і нагадую.'], a: 0, why: '↗ — справжнє питання.' },
          { q: 'Nice weather for a wedding, isn’t it? ↘ (під зливою)', opts: ['Іронія.', 'Щира радість.'], a: 0, why: 'Хвостик ↘ + очевидна неправда = іронія. Як «covers all manner of sins, doesn’t it?» у прем’єра.' }
        ] },
      { key: 'conf', phase: 'after', title: 'Confront softly', type: 'regex',
        intro: 'Назвіть факт і додайте хвостик — без звинувачень і без «you always». Приклад: колега знову спізнився → You missed the start again, didn’t you?',
        items: [
          { q: 'Колега вже втретє «забуває» надіслати звіт.', model: "You haven't sent the report yet, have you?", re: [{ p: '\\b(have|has|had|did|do|does|is|are|was|were|will|would|can|could|shall|aren|isn|wasn|weren)(n\'t|\'t)? (you|he|she|it|we|they|i)$', m: 'хвостик у кінці: …, have you?' }, { p: 'report', m: 'про звіт' }] },
          { q: 'Друг з’їв ваш десерт із холодильника.', model: 'You ate my dessert, didn’t you?', re: [{ p: '\\b(have|has|had|did|do|does|is|are|was|were|will|would|can|could|shall|aren|isn|wasn|weren)(n\'t|\'t)? (you|he|she|it|we|they|i)$', m: 'хвостик у кінці: …, didn’t you?' }, { p: 'dessert|cake|pudding|tiramisu|cheesecake', m: 'про десерт' }] },
          { q: 'Ваша команда знову переносить дедлайн.', model: "We're moving the deadline again, aren't we?", re: [{ p: '\\b(have|has|had|did|do|does|is|are|was|were|will|would|can|could|shall|aren|isn|wasn|weren)(n\'t|\'t)? (you|he|she|it|we|they|i)$', m: 'хвостик у кінці: …, aren’t we?' }, { p: 'deadline', m: 'про дедлайн' }] }
        ] }
    ]
  },

  /* ---------------- 8 ---------------- */
  {
    id: 8, title: 'A friend who bullies us', sub: 'The Prime Minister · Clip 4', v: 'PM', start: 0, end: 160, pause: 102,
    pausePrompt: 'Президент: «наші особливі стосунки досі особливі». Девід мовчав увесь візит. Що він скаже — і як?',
    how: ['Контекст: Девід (Г’ю Грант) — новий прем’єр. Президент США отримав від Британії все, що хотів, і ще й фліртує з Наталі, у яку Девід закоханий.', 'A — до перегляду. B — під час: фрази на слух; відео зупиниться на 1:42.', 'C — як побудована промова. D — ці фрази у ваших ситуаціях.'],
    words: [['firm', 'твердий, непоступливий'], ['tiptoe around sth', 'ходити навшпиньки довкола — уникати прямої розмови'], ['see sth through', 'довести до кінця'], ['special relationship', '«особливі стосунки» — тісний союз Британії і США'], ['cover all manner of sins', 'прикривати будь-що'], ['bully', 'кривдник; той, хто тисне силою'], ['respond to strength', 'реагувати лише на силу']],
    tasks: [
      { key: 'sr', phase: 'before', title: 'Before you watch', type: 'choose',
        items: [
          { q: 'special relationship у британській політиці — це…', opts: ['офіційна назва тісного союзу Британії і США', 'роман двох політиків', 'торгова угода 2003 року'], a: 0, why: 'Фразу популяризував Черчилль. Девід зіграє на подвійному значенні слова relationship.' }
        ] },
      { key: 'pm', phase: 'while', title: 'The speech, by ear', type: 'gaps', hints: true,
        items: [
          { s: "There's no point in {0} around today…", a: [['tiptoeing']] },
          { s: 'I have plans and I plan to {0} them through.', a: [['see']] },
          { s: "Covers all {0} of sins, doesn't it?", a: [['manner']], why: 'Хвостик ↘ — іронія. Зал уже на боці прем’єра.' },
          { s: 'I {0} that this has become a bad relationship.', a: [['fear']], why: 'I fear that… — м’яка рамка. Але всередині тверде слово bad.' },
          { s: "We may be a {0} country, but we're a great one, too.", a: [['small']] },
          { s: 'A friend who {0} us is no longer a friend.', a: [['bullies']] },
          { s: 'Bullies only {0} to strength.', a: [['respond']] }
        ] },
      { key: 'pmp', phase: 'while', title: 'Pause: what will he say?', type: 'choose',
        items: [
          { q: 'Як відповість прем’єр?', opts: ['Ввічливо, але твердо: назве проблему й нову позицію.', 'Подякує і погодиться — так велить протокол.', 'Віджартується і змінить тему.'], a: 0, why: 'Він не ображає президента — він критикує стосунки. Різниця величезна.' }
        ] },
      { key: 'anat', phase: 'after', title: 'Anatomy of a firm answer', type: 'order',
        intro: 'Розставте ходи промови в тому порядку, в якому їх робить Девід.',
        items: [
          { t: 'Picks up the other side’s word: "relationship".', why: 'Бере слово президента і розвертає його. Сперечатися з власним словом найважче.' },
          { t: 'Adds irony with a tag: "…doesn’t it?"', why: 'Хвостик ↘ робить іронію м’якою — і переманює публіку.' },
          { t: 'Names the problem: "I fear… a bad relationship."', why: 'I fear that — ввічлива рамка для жорсткого діагнозу.' },
          { t: 'Says what exactly is wrong: taking, ignoring.', why: 'Конкретика замість емоцій: що саме робить інша сторона.' },
          { t: 'States his value: small, but great — Shakespeare, the Beatles…', why: 'Самоповага з гумором (нога Бекхема), а не скарга.' },
          { t: 'Gives a principle: a friend who bullies is no longer a friend.', why: 'Загальне правило звучить не як образа, а як факт.' },
          { t: 'Draws the consequence: from now on, he’ll be stronger.', why: 'Фінал — про майбутнє, а не про помсту.' }
        ] },
      { key: 'use', phase: 'after', title: 'Use the phrases', type: 'gaps',
        bank: ['tiptoeing', 'see it through', 'covers all manner of sins', 'I fear that', 'respond to'],
        intro: 'Нові ситуації. Вставте фразу з банку.',
        items: [
          { s: "Let's talk about the budget openly — there's no point in {0} around it.", a: [['tiptoeing']] },
          { s: 'I started this project, and I want to {0}.', a: [['see it through']] },
          { s: "'Flexible hours' sounds great. The phrase {0}.", a: [['covers all manner of sins']] },
          { s: '{0} the client won’t like this version.', a: [['I fear that']] },
          { s: 'Some people only {0} deadlines, not requests.', a: [['respond to']] }
        ] }
    ]
  },

  /* ---------------- 9 ---------------- */
  {
    id: 9, title: 'Stand your ground', sub: 'Майстерня', left: STAND_LEFT,
    how: ['Прочитайте зліва п’ять ходів і приклад.', 'Оберіть свою ситуацію: клієнт хоче «ще трошки» безкоштовно, колега видає вашу роботу за свою, орендодавець підвищує ціну посеред договору — або власну.', 'Напишіть по одному реченню на кожен хід. Перевірка покаже, які ходи вийшли.'],
    tasks: [
      { key: 'stand', phase: 'after', title: 'Your statement', type: 'build', wc: [45, 110],
        intro: 'Одне-два речення на кожен хід. Разом — 45–110 слів, приблизно хвилина вголос.',
        chips: ['You keep calling this…', 'I fear that…', 'With respect,', 'We may be…, but…', 'From now on,'],
        steps: [
          { k: 'w', label: '1 · Їхнє слово', ph: 'You keep calling this a "quick favour"…', checks: [{ re: '"|“|”|you (keep|call|called|said|say)|that word|calling (it|this|them)|that phrase|so-called', ok: 'Є чуже слово, яке ви берете в руки.', no: 'Процитуйте їхнє слово: You keep calling this a "…".' }] },
          { k: 'p', label: '2 · Проблема', ph: 'I fear that…', checks: [{ re: "i fear|with respect|the thing is|to be honest|frankly|i'm afraid|i'm concerned", ok: 'Є м’яка рамка для проблеми.', no: "Почніть з рамки: I fear that… / With respect, …" }] },
          { k: 's', label: '3 · Конкретика', ph: 'three extra rounds of edits this month…', checks: [{ re: '\\d|\\b(once|twice|three|four|five|six|ten|every|each|hours?|weeks?|months?|times)\\b', ok: 'Є конкретика: цифри або частота.', no: 'Додайте цифру або частоту: three times, every Friday, 20 hours.' }] },
          { k: 'v', label: '4 · Ваша цінність', ph: 'We may be a small studio, but…', checks: [{ re: 'may be .* but|\\bbut (we|i)\\b|we\'ve|i\'ve|we have|i have', ok: 'Є ваша позиція сили.', no: 'Скажіть, що ви цінні: We may be…, but we… / I’ve delivered…' }] },
          { k: 'c', label: '5 · Наслідок', ph: 'From now on, …', checks: [{ re: 'from now on|going forward|in future|in the future|from today|next time|starting (today|now|next)', ok: 'Є наслідок, спрямований у майбутнє.', no: 'Закінчіть майбутнім: From now on, … / Going forward, …' }, { re: '\\b(always|never)\\b', neg: true, ok: 'Без «always / never».', no: 'Приберіть always / never — це запрошення до суперечки.' }] }
        ],
        model: 'You keep calling these "tiny tweaks". I love that phrase — it covers all manner of sins. With respect, I fear they\'ve become a second project: five extra rounds of edits since March, about thirty unpaid hours. We may be a small studio, but we delivered your launch two weeks early. From now on, any change after sign-off will be quoted separately.' }
    ]
  },

  /* ---------------- 10 ---------------- */
  {
    id: 10, title: 'To me, you are perfect', sub: 'Mark & Juliet · Clip 5', v: 'CC', start: 0, end: 153,
    how: ['Контекст: Святвечір. Марк стукає у двері Джульєтти й Пітера. Він нічого не каже вголос — лише показує картки.', 'A — під час перегляду: що написано на картках. Можна ставити на паузу.', 'B — навіщо картки і що означає «without hope or agenda». C — структура зізнання: вона знадобиться у фінальному завданні.'],
    words: [['carol singers', 'колядники'], ['with any luck', 'якщо пощастить'], ['agenda', 'прихована мета'], ['wasted heart', 'змарноване серце'], ['Enough. Enough now.', 'Досить. Тепер — досить: «я закрив цю тему»']],
    tasks: [
      { key: 'cc', phase: 'while', title: 'Read the cards', type: 'gaps', hints: true,
        intro: 'Що написано на картках? Ставте на паузу, якщо треба.',
        items: [
          { s: "Say it's {0} singers.", a: [['carol']], why: 'Прикриття для Пітера в квартирі.' },
          { s: "With any {0}, by next year I'll be going out with one of these girls…", a: [['luck']], why: 'Жарт, що знижує ставки: «не хвилюйся, я не претендую».' },
          { s: 'But for now let me say, without hope or {0}…', a: [['agenda']] },
          { s: "…just because it's Christmas (and at Christmas you tell the {0})", a: [['truth']] },
          { s: 'To me, you are {0}.', a: [['perfect']] }
        ] },
      { key: 'ccm', phase: 'after', title: 'Why cards?', type: 'choose',
        items: [
          { q: 'Навіщо картка «Say it’s carol singers»?', opts: ['Щоб Пітер у квартирі нічого не запідозрив — це прикриття.', 'Щоб Джульєтта сприйняла все як жарт і не думала про це.', 'Щоб Джульєтта винесла колядникам гроші.'], a: 0, why: 'Перша картка створює безпечну рамку для всього, що буде далі.' },
          { q: '«without hope or agenda» означає…', opts: ['Я нічого від тебе не чекаю і нічого не планую.', 'Я кажу це без надії, бо ти однаково мене не почуєш.', 'Я прийшов без плану, експромтом.'], a: 0, why: 'agenda — прихована мета. Марк знімає з Джульєтти будь-який обов’язок відповідати.' },
          { q: '«Enough. Enough now.» — коли він іде', opts: ['Я сказав усе — і відпускаю це.', 'Досить, бо зараз вийде Пітер.', 'Досить сумувати, пора святкувати.'], a: 0, why: 'Він говорить сам до себе. Тема закрита.' },
          { q: 'Чому зізнання на картках працює?', opts: ['Воно м’яке, з жартами і нічого не вимагає від Джульєтти.', 'Бо написане звучить серйозніше за сказане.', 'Бо Джульєтта може зберегти картки на пам’ять.'], a: 0, why: 'Структура важливіша за слова. Її розберемо в завданні C.' }
        ] },
      { key: 'ccs', phase: 'after', title: 'Anatomy of the cards', type: 'order',
        intro: 'Розставте функції карток у тому порядку, у якому їх показує Марк.',
        items: [
          { t: 'A cover story — so nobody else suspects anything.', why: 'Say it’s carol singers. Безпека для обох.' },
          { t: 'A joke that lowers the stakes.', why: 'Фото моделей: «я не претендую на тебе».' },
          { t: 'Permission: no expectations, just Christmas.', why: 'without hope or agenda — Джульєтта не мусить нічого відповідати.' },
          { t: 'The message itself — one short sentence.', why: 'To me, you are perfect. Найважливіше — найкоротше.' },
          { t: 'Another joke to soften the serious part.', why: 'Картинка з мумією: «любитиму, поки не станеш такою».' },
          { t: 'A simple exit.', why: 'Merry Christmas. І піти.' }
        ] }
    ]
  },

  /* ---------------- 11 ---------------- */
  {
    id: 11, title: 'Driving you', sub: 'Jamie & Aurelia · Clip 6', v: 'DR', start: 140, end: 212,
    how: ['Контекст: письменник Джеймі поїхав у Францію писати книжку. Аурелія з Португалії допомагає йому по господарству. Він не знає португальської, вона — англійської.', 'A — під час перегляду: що каже Джеймі.', 'B — після: що відбувається між ними. C — ваша версія «трьох слів».'],
    words: [['crime', 'кримінальний жанр, детектив'], ['scary', 'страшний'], ['language barrier', 'мовний бар’єр'], ['the saddest part', 'найсумніша частина']],
    tasks: [
      { key: 'dr', phase: 'while', title: 'Three-word English', type: 'gaps', hints: true,
        intro: 'Аурелія питає про книжку. Джеймі пояснює… як може.',
        items: [
          { s: 'Crime… {0}… scary.', a: [['murder']] },
          { s: 'Sometimes scary, and sometimes {0}.', a: [['not']] },
          { s: "Mainly scary: how bad the {0} is.", a: [['writing']], why: 'Самоіронія: найстрашніше в його детективі — те, як він написаний.' },
          { s: "It's my favourite time of day, {0} you.", a: [['driving']], why: 'Він певен, що вона не зрозуміє. Тому й каже правду.' }
        ] },
      { key: 'drm', phase: 'after', title: 'What just happened?', type: 'choose',
        items: [
          { q: 'Аурелія відповідає португальською (див. субтитри). Про що вона?', opts: ['Що їй щодня сумно з ним прощатися.', 'Що їй подобається його машина.', 'Що вона завтра не прийде на роботу.'], a: 0, why: 'Вони кажуть одне й те саме — і обоє певні, що їх не зрозуміли.' },
          { q: 'Чому Джеймі говорить так відверто?', opts: ['Бо певен, що вона не розуміє англійської.', 'Бо в машині вони нарешті наодинці.', 'Бо хоче, щоб вона вивчила англійську.'], a: 0, why: 'Мовний бар’єр тут працює як картки Марка: безпечна рамка для правди.' }
        ] },
      { key: 'three', phase: 'after', title: 'Your three words', type: 'free',
        intro: 'Уявіть, що знаєте лише п’ятдесят англійських слів. Поясніть свою роботу так, як Джеймі пояснює книжку: 3–8 слів, без граматики.',
        items: [
          { q: 'My job in a few words', checks: [{ re: '^\\W*([A-Za-z\'’]+\\W+){2,7}[A-Za-z\'’]*\\W*$', ok: 'Коротко — як у Джеймі.', no: 'Від трьох до восьми слів!' }], model: 'Code… bugs… coffee… sometimes magic.' }
        ] }
    ]
  },

  /* ---------------- 12 ---------------- */
  {
    id: 12, title: 'The proposal', sub: 'Jamie & Aurelia · Clip 7', v: 'JA', start: 40, end: 165,
    how: ['Контекст: Джеймі повернувся до Лондона і кілька тижнів учив португальську. На Різдво він летить до Марселя, знаходить ресторан батька Аурелії, а за ним іде півміста.', 'A — до перегляду: прогноз. Під час — читайте субтитри його промови.', 'B — після: що відповіла Аурелія. C — ваше «неідеальне» речення.'],
    words: [['propose (to sb)', 'освідчитися'], ['hardly know sb', 'ледве знати когось'], ['evidence', 'докази'], ['the easy answer', 'проста відповідь']],
    tasks: [
      { key: 'jap', phase: 'before', title: 'Predict', type: 'choose',
        items: [
          { q: 'Джеймі вчив португальську кілька тижнів. Як звучатиме його освідчення?', opts: ['З помилками — але зрозуміло.', 'Ідеально, як у носія.', 'Почне португальською і перейде на англійську.'], a: 0, why: 'У субтитрах видно його ламану граматику. І нікого в залі це не зупиняє.' }
        ] },
      { key: 'jaa', phase: 'after', title: "Aurelia's answer", type: 'choose',
        items: [
          { q: 'Якою мовою відповідає Аурелія?', opts: ['Англійською: вона теж таємно вчила його мову.', 'Португальською.', 'Французькою.'], a: 0, why: 'Обоє вчили мову одне одного, не знаючи про це. Обоє — з помилками.' },
          { q: 'Що об’єднує всі сцени цього уроку?', opts: ['Найважливіше сказано не ідеально: коротко, м’яко, з жартом або з помилками.', 'Британці приховують почуття навіть у найважливіші моменти.', 'Головне — підібрати точні слова, тоді все вийде.'], a: 0, why: 'Ідеальна граматика ще нікому не допомогла освідчитися. Допомогли сміливість і структура.' }
        ] },
      { key: 'imp', phase: 'after', title: 'Your imperfect sentence', type: 'free',
        intro: 'Що ви сказали б англійською комусь реальному, якби не боялися помилок? Одне-два речення.',
        items: [
          { q: 'To someone real', checks: [{ re: '[a-z].{18,}', ok: 'Є повне речення.', no: 'Напишіть хоча б одне повне речення.' }, { re: "sorry for my english|my english is (bad|not good|terrible|poor)", neg: true, ok: 'Без вибачень за англійську.', no: 'Приберіть «sorry for my English»: Джеймі не вибачався.' }], model: "I don't say this often, but working with you this year made me better at my job. Thank you." }
        ] }
    ]
  },

  /* ---------------- 13 ---------------- */
  {
    id: 13, title: 'Vocabulary workout', sub: 'Лексика', left: '__VOCAB__',
    how: ['Зліва — слова уроку. Повний тренажер із картками — у розділі «Словник».', 'A — різдвяні слова в нових реченнях.', 'B — фрази з кліпів: оберіть правильне слово.'],
    tasks: [
      { key: 'xm', phase: 'after', title: 'Christmas, British-style', type: 'gaps',
        bank: ['Secret Santa', 'regift', 'stocking filler', 'Boxing Day', 'gift-wrapped', 'cracker', 'nativity play', 'carol singers'],
        items: [
          { s: 'Our office does {0}: everyone buys a present for one random colleague.', a: [['Secret Santa']] },
          { s: "I got three candles last year — I'll probably {0} one.", a: [['regift']] },
          { s: 'Socks are the perfect {0}: cheap, small and useful.', a: [['stocking filler']] },
          { s: 'In the UK, {0} is a public holiday on 26 December.', a: [['Boxing Day']] },
          { s: "Would you like it {0}? — Yes, please, it's a present.", a: [['gift-wrapped']] },
          { s: 'Everyone pulls a {0} before dinner and puts on a paper crown.', a: [['cracker']] },
          { s: 'My daughter is playing a sheep in the school {0}.', a: [['nativity play']] },
          { s: 'We heard {0} outside and gave them some money.', a: [['carol singers']] }
        ] },
      { key: 'col', phase: 'after', title: 'Which word?', type: 'choose',
        items: [
          { q: "Let's not ___ around the problem.", opts: ['tiptoe', 'jump', 'run'], a: 0 },
          { q: "I'll have a ___ around in the cupboard.", opts: ['poke', 'push', 'kick'], a: 0 },
          { q: 'I never really ___ to him.', opts: ['warmed', 'heated', 'boiled'], a: 0 },
          { q: 'Are we on the right ___?', opts: ['track', 'rail', 'way'], a: 0 },
          { q: 'The candles were the final ___.', opts: ['flourish', 'flower', 'finish'], a: 0 },
          { q: 'Bullies only respond ___ strength.', opts: ['to', 'on', 'at'], a: 0 }
        ] }
    ]
  },

  /* ---------------- 14 ---------------- */
  {
    id: 14, title: 'Your cue cards', sub: 'Фінальне завдання', left: CARDS_LEFT,
    how: ['Оберіть людину, якій хочете щось сказати наприкінці року.', 'Напишіть шість карток за структурою Марка — по одній думці на картку.', 'Натисніть «Перевірити», а потім «Показати мої картки».'],
    tasks: [
      { key: 'cue', phase: 'after', title: 'Six cards', type: 'build', wc: [30, 90], cards: true,
        intro: 'Одна картка — одна думка, до 15 слів. Разом — 30–90 слів.',
        chips: ['If anyone asks,', 'This year…', "Just because it's almost New Year,", 'Without any agenda,', 'Not bad for someone who…', 'Happy New Year.'],
        steps: [
          { k: '1', label: 'Картка 1 · Вхід', ph: 'If anyone asks, this is a very serious email.', checks: [{ re: "say it'?s|if anyone asks|pretend|serious|official|don't worry|this is (just|only|not)|warning", ok: 'Є легкий вхід.', no: 'Почніть з прикриття або жарту: If anyone asks… / Say it’s…' }] },
          { k: '2', label: 'Картка 2 · Контекст', ph: 'This year we…', checks: [{ re: 'this year|in 20\\d\\d|these (months|weeks)|since|when (we|you|i)|remember|last (year|month|spring|summer)', ok: 'Є контекст.', no: 'Додайте контекст: This year… / Since we…' }] },
          { k: '3', label: 'Картка 3 · Дозвіл', ph: "Just because it's almost New Year…", checks: [{ re: "without|just because|no reason|christmas|new year|for once|before the year ends", ok: 'Є рамка, яка нічого не вимагає.', no: "Дайте дозвіл: Just because it's almost New Year… / Without any agenda…" }] },
          { k: '4', label: 'Картка 4 · Суть', ph: 'you made…', checks: [{ re: "\\byou(r)?\\b", ok: 'Картка про людину.', no: 'Суть — про людину: you / your.' }, { re: "thank|grateful|glad|perfect|best|proud|miss|lucky|love|admire|couldn't have|better|made", ok: 'Є головна думка.', no: 'Скажіть головне: thank you for… / you made… / I’m proud…' }] },
          { k: '5', label: 'Картка 5 · Пом’якшення', ph: 'Not bad for someone who…', checks: [{ re: "quite|a bit|rather|not bad|slightly|not exactly|probably|until|even if|despite|someone who|still can't", ok: 'Є жарт або понижене формулювання.', no: 'Пом’якшіть: Not bad for someone who… / …quite a lot.' }] },
          { k: '6', label: 'Картка 6 · Вихід', ph: 'Happy New Year.', checks: [{ re: 'merry christmas|happy new year|happy holidays|see you|cheers|enough', ok: 'Є простий вихід.', no: 'Закінчіть просто: Happy New Year. / Merry Christmas.' }] }
        ],
        model: "If anyone asks, this is a very serious email. / This year we shipped two products and survived one office move. / So, just because it's almost New Year, and without any agenda: / you made this team quite a lot better. Thank you. / Not bad for someone who still can't unmute on Zoom. / Happy New Year." }
    ]
  },

  /* ---------------- 15 ---------------- */
  {
    id: 15, title: 'Final quiz', sub: 'Підсумок',
    left: `<span class="kicker">Підсумок</span><h3>What we learned</h3>
<ul class="chk">
  <li><b>Understatement</b><i>Найважливіше часто звучить найтихіше: a bit of a problem, not exactly cheap.</i></li>
  <li><b>Polite pressure</b><i>Сходинки від Would you mind…? до I need it today, thanks. Ввічливість — не розмитість.</i></li>
  <li><b>Quite, rather, a bit</b><i>a bit — з поганим; quite — «досить» або «цілком»; rather — більше, ніж чекали.</i></li>
  <li><b>Question tags</b><i>Форма — за допоміжним дієсловом; зміст — за інтонацією.</i></li>
  <li><b>Stand your ground</b><i>Їхнє слово → проблема → конкретика → ваша цінність → наслідок.</i></li>
  <li><b>Cue cards</b><i>Вхід → контекст → дозвіл → суть → жарт → вихід.</i></li>
</ul>
<div class="purpose"><b>Merry Christmas</b>Дванадцять питань — і урок завершено. Якщо хочеться повторити слова, загляньте в «Словник».</div>`,
    how: ['Дванадцять питань з усього уроку.', 'Після перевірки поруч із кожною помилкою з’явиться пояснення.'],
    tasks: [
      { key: 'quiz', phase: 'after', title: 'Final quiz', type: 'choose', quiz: true }
    ]
  }
];
