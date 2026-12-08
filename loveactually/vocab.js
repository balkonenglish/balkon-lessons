/* =========================================================
   Словник уроку — тренування, картки, список
   Same logic as the Balkon vocabulary trainer:
   sets · formats (mix, EN→UA, UA→EN, write, gap, listen) · 10/20/30 · mistakes first
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const root = $('#vt'); if (!root) return;

  /* ---------- data ---------- */
  const SETS = [];
  const ALL = [];
  [['A', 'Christmas & softeners', VOCAB_A], ['B', 'Words from the clips', VOCAB_B]].forEach(([deck, group, arr]) => arr.forEach((sl, i) => {
    const id = deck + i;
    const name = deck === 'A' ? sl.title : `${sl.cat.split(' · ')[0].replace('CLIPS', 'Clips').replace('CLIP', 'Clip')} · ${sl.title}`;
    SETS.push({ id, group, name, n: sl.items.length });
    sl.items.forEach(it => ALL.push(Object.assign({ set: id, group }, it)));
  }));

  /* ---------- state ---------- */
  const KEY = 'balkon-loveactually-vocab-v1';
  let V = { p: {}, sets: SETS.map(s => s.id), fmt: 'mix', n: 20, front: 'en', tab: 'train' };
  try { const raw = localStorage.getItem(KEY); if (raw) V = Object.assign(V, JSON.parse(raw)); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(V)); } catch (e) {} };
  const P = w => V.p[w] || (V.p[w] = { l: 0, e: 0, s: 0 });
  const learned = w => (V.p[w] || {}).l >= 3;
  const inProgress = w => { const x = V.p[w]; return x && x.s && x.l < 3; };

  /* ---------- text helpers ---------- */
  const clean = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/\b(sth|sb)\b/g, ' ').replace(/[…?!.,"«»—:;]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(a|an|the|to) /, '').replace(/^be /, '');
  const alts = it => it.w.split(/ · | \/ /).map(clean).filter(Boolean);
  const isRight = (it, v, extra) => { const c = clean(v); if (!c) return false; return alts(it).includes(c) || (extra && clean(extra) === c); };
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function gapOf(it) {
    const cands = [];
    alts(it).forEach(a => { cands.push(a); const f = a.split(' '); if (f.length > 2) cands.push(f.slice(0, 2).join(' ')); });
    for (const ex of it.ex) for (const c of cands) {
      const parts = c.split(' ').map(p => reEsc(p) + "[\\w']{0,3}");
      const m = new RegExp('\\b' + parts.join('\\s+') + '\\b', 'i').exec(ex);
      if (m) return { before: ex.slice(0, m.index), ans: m[0], after: ex.slice(m.index + m[0].length) };
    }
    return null;
  }
  const canSpeak = 'speechSynthesis' in window;
  function speak(text) { if (!canSpeak) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text.replace(/sth|sb|…/g, '')); u.lang = 'en-GB'; u.rate = .9; speechSynthesis.speak(u); } catch (e) {} }

  /* ---------- shell ---------- */
  const FMTS = [
    ['mix', 'Мікс', 'Нові слова спершу впізнаєте серед варіантів, знайомі вже пишете самостійно й вставляєте в речення.'],
    ['en2ua', 'EN → UA', 'Бачите англійське слово — обираєте переклад із чотирьох.'],
    ['ua2en', 'UA → EN', 'Бачите переклад — обираєте англійське слово з чотирьох.'],
    ['write', 'Написати слово', 'Бачите переклад і підказку — пишете слово англійською.'],
    ['gap', 'Пропуск у реченні', 'Бачите речення з пропуском — вписуєте слово в потрібній формі.'],
    ['listen', 'На слух', 'Слухаєте слово з британською вимовою — пишете його.']
  ];
  function pool() { return ALL.filter(it => V.sets.includes(it.set)); }

  function render() {
    const nL = ALL.filter(it => learned(it.w)).length, nP = ALL.filter(it => inProgress(it.w)).length;
    root.innerHTML = `
      <div class="vt-stats"><div><b>${nL}</b><span>вивчено</span></div><div><b>${nP}</b><span>у процесі</span></div><div><b>${ALL.length - nL - nP}</b><span>ще попереду</span></div></div>
      <div class="vt-tabs" role="tablist">${[['train', 'Тренування'], ['cards', 'Картки'], ['list', 'Список']].map(([k, l]) => `<button class="${V.tab === k ? 'on' : ''}" data-vtab="${k}">${l}</button>`).join('')}</div>
      <div id="vtBody"></div>`;
    $$('[data-vtab]', root).forEach(b => b.onclick = () => { V.tab = b.dataset.vtab; save(); render(); });
    ({ train: renderSetup, cards: renderCards, list: renderList })[V.tab]();
  }

  function setChips() {
    return ['Christmas & softeners', 'Words from the clips'].map(g => `<div class="vt-group"><div class="vt-gh">${g}<button class="vt-link" data-all="${g}">усі</button></div><div class="vt-sets">${SETS.filter(s => s.group === g).map(s => { const k = ALL.filter(it => it.set === s.id && learned(it.w)).length; return `<button class="vt-set${V.sets.includes(s.id) ? ' on' : ''}" data-set="${s.id}"><i>✓</i><b>${esc(s.name)}</b><span>${s.n} слів · вивчено ${k}</span></button>`; }).join('')}</div></div>`).join('');
  }
  function bindSets(after) {
    $$('[data-set]', root).forEach(b => b.onclick = () => { const id = b.dataset.set; V.sets = V.sets.includes(id) ? V.sets.filter(x => x !== id) : V.sets.concat(id); save(); after(); });
    $$('[data-all]', root).forEach(b => b.onclick = () => { const ids = SETS.filter(s => s.group === b.dataset.all).map(s => s.id); const allOn = ids.every(i => V.sets.includes(i)); V.sets = allOn ? V.sets.filter(i => !ids.includes(i)) : [...new Set(V.sets.concat(ids))]; save(); after(); });
  }

  /* ---------- training: setup ---------- */
  function renderSetup() {
    const n = pool().length, fm = FMTS.find(f => f[0] === V.fmt);
    $('#vtBody').innerHTML = `
      <div class="vt-panel">
        <h4>Що тренуємо</h4>${setChips()}
        <h4>Формат</h4><div class="vt-fmts">${FMTS.map(f => `<button class="${V.fmt === f[0] ? 'on' : ''}" data-fmt="${f[0]}">${f[1]}</button>`).join('')}</div>
        <p class="vt-note">${fm[2]}${V.fmt === 'listen' && !canSpeak ? ' У цьому браузері озвучення недоступне — оберіть інший формат.' : ''}</p>
        <h4>Слів за сесію</h4><div class="vt-fmts">${[10, 20, 30].map(k => `<button class="${V.n === k ? 'on' : ''}" data-n="${k}">${k}</button>`).join('')}</div>
        <div class="vt-start"><button class="btn green big" id="vtGo"${n ? '' : ' disabled'}>Почати · ${Math.min(V.n, n)} слів</button><span>У наборі ${n} слів. Спершу йдуть ті, в яких були помилки, потім нові.</span></div>
        <div class="vt-reset"><button class="vt-link" id="vtReset">Скинути весь прогрес</button></div>
      </div>`;
    bindSets(renderSetup);
    $$('[data-fmt]').forEach(b => b.onclick = () => { V.fmt = b.dataset.fmt; save(); renderSetup(); });
    $$('[data-n]').forEach(b => b.onclick = () => { V.n = +b.dataset.n; save(); renderSetup(); });
    $('#vtGo').onclick = startSession;
    $('#vtReset').onclick = function () { if (this.dataset.c) { V.p = {}; save(); render(); } else { this.dataset.c = 1; this.textContent = 'Точно? Натисніть ще раз — прогрес зникне'; setTimeout(() => { delete this.dataset.c; this.textContent = 'Скинути весь прогрес'; }, 4000); } };
  }

  /* ---------- training: session ---------- */
  let Q = [], qi = 0, score = 0, misses = [];
  function startSession() {
    const p = pool();
    const rank = it => { const x = V.p[it.w]; if (x && x.e > 0 && x.l < 3) return 0; if (!x || !x.s) return 1; if (x.l < 3) return 2; return 3; };
    const sorted = shuffle(p).sort((a, b) => rank(a) - rank(b) || ((V.p[b.w] || {}).e || 0) - ((V.p[a.w] || {}).e || 0));
    Q = shuffle(sorted.slice(0, V.n)).map(it => ({ it, type: pickType(it) }));
    qi = 0; score = 0; misses = []; ask();
  }
  function pickType(it) {
    let t = V.fmt;
    if (t === 'mix') { const l = (V.p[it.w] || {}).l || 0; t = l === 0 ? (Math.random() < .5 ? 'en2ua' : 'ua2en') : l === 1 ? (Math.random() < .5 ? 'ua2en' : 'write') : ['write', 'gap', canSpeak ? 'listen' : 'write'][Math.floor(Math.random() * 3)]; }
    if (t === 'gap' && !gapOf(it)) t = 'write';
    if (t === 'listen' && !canSpeak) t = 'write';
    return t;
  }
  function options(it, field) {
    const others = shuffle(ALL.filter(x => x.w !== it.w && x[field] !== it[field])).slice(0, 3);
    return shuffle([it].concat(others));
  }
  function ask() {
    if (qi >= Q.length) return summary();
    const { it, type } = Q[qi]; const g = type === 'gap' ? gapOf(it) : null;
    const head = `<div class="vt-sbar"><button class="vt-link" id="vtQuit">← Завершити</button><div class="prog"><i style="width:${qi / Q.length * 100}%"></i></div><span>${qi + 1} / ${Q.length}</span></div>`;
    let body = '';
    if (type === 'en2ua') body = `<div class="vt-kind">Оберіть переклад</div><div class="vt-word">${esc(it.w)}</div><div class="vt-pat">${esc(it.p)}</div><div class="vt-opts">${options(it, 'ua').map(o => `<button data-w="${esc(o.w)}">${esc(o.ua)}</button>`).join('')}</div>`;
    if (type === 'ua2en') body = `<div class="vt-kind">Оберіть слово англійською</div><div class="vt-word ua">${esc(it.ua)}</div><div class="vt-opts">${options(it, 'w').map(o => `<button data-w="${esc(o.w)}">${esc(o.w)}</button>`).join('')}</div>`;
    if (type === 'write') body = `<div class="vt-kind">Напишіть англійською</div><div class="vt-word ua">${esc(it.ua)}</div><div class="vt-pat">Підказка: ${esc(alts(it)[0][0])}… · ${esc(it.p)}</div><form class="vt-in"><input type="text" id="vtA" autocomplete="off" spellcheck="false" placeholder="Ваша відповідь"><button class="btn">Перевірити</button></form>`;
    if (type === 'gap') body = `<div class="vt-kind">Вставте слово в речення</div><div class="vt-sent">${esc(g.before)}<span class="vt-blank">______</span>${esc(g.after)}</div><div class="vt-pat">${esc(it.ua)}</div><form class="vt-in"><input type="text" id="vtA" autocomplete="off" spellcheck="false" placeholder="Слово в потрібній формі"><button class="btn">Перевірити</button></form>`;
    if (type === 'listen') body = `<div class="vt-kind">Послухайте і напишіть</div><button class="vt-play" id="vtPlay" aria-label="Прослухати ще раз">▶</button><form class="vt-in"><input type="text" id="vtA" autocomplete="off" spellcheck="false" placeholder="Що ви почули?"><button class="btn">Перевірити</button></form>`;
    $('#vtBody').innerHTML = `<div class="vt-session">${head}<div class="vt-q">${body}<div id="vtFb"></div></div></div>`;
    $('#vtQuit').onclick = () => summary(true);
    $$('.vt-opts button').forEach(b => b.onclick = () => answer(b.dataset.w === it.w, b));
    const f = $('.vt-in'); if (f) { f.onsubmit = e => { e.preventDefault(); answer(isRight(it, $('#vtA').value, g && g.ans)); }; setTimeout(() => $('#vtA').focus(), 30); }
    if (type === 'listen') { speak(it.w); $('#vtPlay').onclick = () => speak(it.w); }
  }
  function answer(ok, btn) {
    const { it, type } = Q[qi]; const x = P(it.w);
    if ($('#vtFb').dataset.done) return; $('#vtFb').dataset.done = 1;
    x.s = 1; if (ok) { x.l = Math.min(3, x.l + 1); score++; } else { x.e++; x.l = Math.max(0, x.l - 1); misses.push(it); }
    save();
    $$('.vt-opts button').forEach(b => { b.disabled = true; if (b.dataset.w === it.w) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); });
    const inp = $('#vtA'); if (inp) { inp.disabled = true; inp.classList.add(ok ? 'good' : 'bad'); }
    const g = type === 'gap' ? gapOf(it) : null;
    $('#vtFb').innerHTML = `<div class="vt-fb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Правильно' : 'Не зовсім'}</b>
      <div class="vt-ans"><span class="w">${esc(g ? g.ans : it.w)}</span> — ${esc(it.ua)}</div>
      <div class="vt-ex">${esc(it.ex[0])}</div>${it.tip ? `<div class="vt-tip">${esc(it.tip)}</div>` : ''}
      <button class="btn green" id="vtNext">${qi + 1 < Q.length ? 'Далі' : 'Підсумок'}</button></div>`;
    if (!ok || type !== 'listen') speak(it.w.split(' · ')[0]);
    $('#vtNext').onclick = () => { qi++; ask(); }; $('#vtNext').focus();
  }
  function summary(early) {
    const done = early ? qi : Q.length;
    $('#vtBody').innerHTML = `<div class="vt-session vt-sum"><h3>${score === done && done ? 'Чисто!' : 'Сесію завершено'}</h3><p class="vt-big">${score} / ${done}</p>
      ${misses.length ? `<h4>Варто повторити</h4><ul class="vt-miss">${misses.map(m => `<li><b>${esc(m.w)}</b> — ${esc(m.ua)}<span>${esc(m.ex[0])}</span></li>`).join('')}</ul>` : '<p>Жодної помилки в цій сесії.</p>'}
      <div class="vt-start"><button class="btn green" id="vtAgain">Ще одна сесія</button><button class="btn ghost" id="vtBack">До налаштувань</button></div></div>`;
    $('#vtAgain').onclick = startSession; $('#vtBack').onclick = render;
  }

  /* ---------- cards ---------- */
  let ci = 0, flipped = false, order = null;
  function cardList() { const p = pool(); if (!order || order.length !== p.length || order.some(w => !p.find(x => x.w === w))) order = p.map(x => x.w); return order.map(w => ALL.find(x => x.w === w)); }
  function renderCards() {
    const list = cardList(); if (ci >= list.length) ci = 0;
    $('#vtBody').innerHTML = `
      <div class="vt-panel vt-cardctl"><details><summary>Набори (${V.sets.length} з ${SETS.length})</summary>${setChips()}</details>
        <div class="vt-fmts"><button class="${V.front === 'en' ? 'on' : ''}" data-front="en">Спершу англійською</button><button class="${V.front === 'ua' ? 'on' : ''}" data-front="ua">Спершу українською</button><button data-shuf="1">Перемішати</button><button id="vtFull">На весь екран</button></div></div>
      <div class="vt-stage" id="vtStage">${list.length ? '' : '<p>Оберіть хоча б один набір.</p>'}</div>`;
    bindSets(() => { order = null; ci = 0; renderCards(); });
    $$('[data-front]').forEach(b => b.onclick = () => { V.front = b.dataset.front; save(); flipped = false; renderCards(); });
    $('[data-shuf]').onclick = () => { order = shuffle(cardList().map(x => x.w)); ci = 0; flipped = false; renderCards(); };
    $('#vtFull').onclick = () => { const st = $('#vtStage'); if (st.requestFullscreen) st.requestFullscreen().catch(() => st.classList.add('vt-focus')); else st.classList.add('vt-focus'); };
    if (list.length) drawCard();
  }
  function drawCard() {
    const list = cardList(); const it = list[ci]; const st = $('#vtStage'); if (!it) return;
    const lv = (V.p[it.w] || {}).l || 0;
    const front = V.front === 'en' ? `<div class="vt-cw">${esc(it.w)}</div><div class="vt-cp">${esc(it.p)}</div>` : `<div class="vt-cw ua">${esc(it.ua)}</div>`;
    const back = `<div class="vt-cw sm">${esc(it.w)}</div><div class="vt-cu">${esc(it.ua)}</div><div class="vt-cp">${esc(it.p)}</div>${it.clip ? `<div class="vt-cc">${esc(it.clip)}</div>` : ''}<ul>${it.ex.map(e => `<li>${esc(e)}</li>`).join('')}</ul>${it.tip ? `<div class="vt-tip">${esc(it.tip)}</div>` : ''}`;
    st.innerHTML = `<button class="vt-x" id="vtExit" aria-label="Вийти з повноекранного режиму">✕</button>
      <div class="vt-meta"><span>${ci + 1} / ${list.length}</span><span>${esc(SETS.find(s => s.id === it.set).name)}</span><span class="vt-lv">${lv >= 3 ? 'вивчено' : lv ? 'у процесі' : 'нове'}</span></div>
      <div class="vt-card${flipped ? ' flip' : ''}" id="vtCard" tabindex="0" role="button" aria-label="Перевернути картку">${flipped ? back : front}<div class="vt-hint">${flipped ? '' : 'Натисніть або пробіл, щоб перевернути'}</div></div>
      <div class="vt-cbar"><button class="btn ghost" id="vtPrev" aria-label="Попередня">←</button><button class="btn ghost" id="vtSay">🔊 Вимова</button><button class="btn" id="vtNo">Ще вчу</button><button class="btn green" id="vtYes">Знаю</button><button class="btn ghost" id="vtNextC" aria-label="Наступна">→</button></div>`;
    const go = d => { ci = (ci + d + list.length) % list.length; flipped = false; drawCard(); };
    $('#vtCard').onclick = () => { flipped = !flipped; drawCard(); };
    $('#vtPrev').onclick = () => go(-1); $('#vtNextC').onclick = () => go(1);
    $('#vtSay').onclick = () => speak(it.w.split(' · ')[0]);
    $('#vtYes').onclick = () => { const x = P(it.w); x.s = 1; x.l = 3; save(); go(1); };
    $('#vtNo').onclick = () => { const x = P(it.w); x.s = 1; x.l = Math.min(x.l, 1); save(); go(1); };
    $('#vtExit').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); st.classList.remove('vt-focus'); };
    st.onkeydown = null;
  }
  document.addEventListener('keydown', e => {
    if (V.tab !== 'cards' || !$('#vtCard') || !$('#v-cards').classList.contains('on')) return;
    if (e.target.matches('input, textarea')) return;
    if (e.key === ' ') { e.preventDefault(); $('#vtCard').click(); }
    if (e.key === 'ArrowRight') $('#vtNextC').click();
    if (e.key === 'ArrowLeft') $('#vtPrev').click();
    if (e.key === 'Escape') $('#vtStage').classList.remove('vt-focus');
  });
  document.addEventListener('fullscreenchange', () => { const st = $('#vtStage'); if (st) st.classList.toggle('vt-fs', document.fullscreenElement === st); });

  /* ---------- list ---------- */
  let q = '';
  function renderList() {
    const list = pool().filter(it => !q || (it.w + ' ' + it.ua).toLowerCase().includes(q.toLowerCase()));
    $('#vtBody').innerHTML = `
      <div class="vt-panel vt-cardctl"><details><summary>Набори (${V.sets.length} з ${SETS.length})</summary>${setChips()}</details>
        <div class="vt-lrow"><input type="text" id="vtQ" placeholder="Пошук слова" value="${esc(q)}">
        <button class="btn sm" id="vtCopy1">Скопіювати список</button><button class="btn sm ghost" id="vtCopy2">Скопіювати з прикладами</button><button class="btn sm ghost" id="vtCsv">Завантажити CSV</button><span id="vtMsg" class="vt-msg"></span></div>
        <p class="vt-note">«Скопіювати список» дає формат «слово — переклад» по рядку: його можна вставити в нотатки або імпортувати в Quizlet чи Anki.</p></div>
      <table class="vt-table"><thead><tr><th>Слово</th><th>Переклад</th><th>Приклад</th></tr></thead><tbody>${list.map(it => { const l = (V.p[it.w] || {}).l || 0; return `<tr><td><span class="dot l${Math.min(l, 3)}"></span><b>${esc(it.w)}</b><small>${esc(it.p)}</small></td><td>${esc(it.ua)}</td><td>${esc(it.ex[0])}</td></tr>`; }).join('')}</tbody></table>`;
    bindSets(renderList);
    const qi2 = $('#vtQ'); qi2.oninput = () => { q = qi2.value; const pos = qi2.selectionStart; renderList(); const n = $('#vtQ'); n.focus(); n.setSelectionRange(pos, pos); };
    const copy = (txt, msg) => (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => $('#vtMsg').textContent = msg, () => { $('#vtMsg').textContent = 'Не вдалося скопіювати — виділіть таблицю вручну'; });
    $('#vtCopy1').onclick = () => copy(list.map(it => `${it.w} — ${it.ua}`).join('\n'), `Скопійовано ${list.length} слів ✓`);
    $('#vtCopy2').onclick = () => copy(list.map(it => `${it.w} — ${it.ua}\n   ${it.p}\n   ${it.ex.join(' / ')}`).join('\n\n'), `Скопійовано з прикладами ✓`);
    $('#vtCsv').onclick = () => {
      const cell = s => '"' + String(s).replace(/"/g, '""') + '"';
      const csv = '﻿' + [['word', 'translation', 'pattern', 'example']].concat(list.map(it => [it.w, it.ua, it.p, it.ex[0]])).map(r => r.map(cell).join(',')).join('\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'love-actually-vocabulary.csv'; document.body.appendChild(a); a.click(); a.remove();
    };
  }

  render();
  document.querySelector('[data-view="cards"]').addEventListener('click', () => render());
})();
