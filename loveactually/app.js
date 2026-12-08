/* SAY LESS, MEAN MORE — Love Actually lesson */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const LET = 'ABCDEFG';
  const PHASE = { before: 'До перегляду', while: 'Під час перегляду', after: 'Після перегляду' };

  /* ---------- state ---------- */
  const KEY = 'balkon-loveactually-v1';
  let S = { inputs: {}, done: {}, cards: {}, checked: {}, step: 1 };
  try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const getI = k => S.inputs[k];
  const setI = (k, v) => { S.inputs[k] = v; save(); };

  const norm = s => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').replace(/\s*([,.?!])(?!\d)\s*/g, '$1 ').trim().replace(/[.!?]+$/, '').trim();
  const numNorm = s => String(s || '').toLowerCase().replace(/[$¢%\s]/g, '').replace(/,(?=\d{3}\b)/g, '').replace(/,/g, '.').replace(/(\d)k$/, '$1000').replace(/(\d)m$/, '$1000000').replace(/million$/, '000000');

  /* ---------- views ---------- */
  function openView(name) {
    $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.view === name));
    $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + name));
    $('#hero').style.display = name === 'lesson' ? '' : 'none';
    if (name !== 'lesson' && player && player.pauseVideo) try { player.pauseVideo(); } catch (e) {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('#nav button').forEach(b => b.onclick = () => openView(b.dataset.view));
  $$('[data-start]').forEach(b => b.onclick = e => { e.preventDefault(); $('#rail').scrollIntoView({ behavior: 'smooth' }); });

  /* ---------- player ---------- */
  let player = null, ytReady = false, pending = null, pausedOnce = false, tick = null, cur = null;
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('yt', {
      width: '100%', height: '100%',
      playerVars: { rel: 0, modestbranding: 1, playsinline: 1, cc_load_policy: 1, cc_lang_pref: 'en', hl: 'en', iv_load_policy: 3 },
      events: {
        onReady: () => { ytReady = true; if (pending) { cueClip(pending); pending = null; } },
        onStateChange: e => {
          clearInterval(tick);
          if (e.data === 1 && cur && cur.pause) {
            tick = setInterval(() => {
              const t = player.getCurrentTime ? player.getCurrentTime() : 0;
              if (!pausedOnce && t >= cur.pause && t < cur.pause + 4) {
                pausedOnce = true; player.pauseVideo();
                $('#ovText').textContent = cur.pausePrompt; $('#overlay').classList.add('on');
                const pt = cur.tasks.find(t => /Pause/.test(t.title)); if (pt) flash(pt.key);
              }
            }, 250);
          }
          if (e.data === 0 && cur) {
            $('#ovText').textContent = 'Фрагмент закінчився. Переходьте до завдань «після перегляду» праворуч.';
            $('#ovGo').textContent = '↺ Переглянути ще раз';
            $('#ovGo').onclick = () => { $('#overlay').classList.remove('on'); resetGo(); cueClip(cur, true); };
            $('#overlay').classList.add('on');
            const after = cur.tasks.find(t => t.phase === 'after'); if (after) flash(after.key);
          }
        }
      }
    });
  };
  function resetGo() { $('#ovGo').textContent = 'Продовжити ▶'; $('#ovGo').onclick = () => { $('#overlay').classList.remove('on'); player.playVideo(); }; }
  resetGo();
  function cueClip(st, play) {
    pausedOnce = false; $('#overlay').classList.remove('on');
    if (!ytReady || !player) { pending = st; return; }
    const o = { videoId: VIDEOS[st.v].id, startSeconds: st.start, endSeconds: st.end };
    play ? player.loadVideoById(o) : player.cueVideoById(o);
  }
  function flash(key) { const el = $('#p-' + key); if (!el) return; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }

  /* ---------- rail & step ---------- */
  function renderRail() {
    $('#rail').innerHTML = STEPS.map(s => `<button class="rs${s.id === S.step ? ' on' : ''}${S.done[s.id] ? ' done' : ''}" data-s="${s.id}" data-co="${coOf(s)}" title="${esc(s.title)}"><b>${S.done[s.id] ? '✓ ' + s.id : s.id}</b><span>${esc(s.title)}</span><i>${esc(s.v ? '▶ ' + VIDEOS[s.v].name : s.sub)}</i></button>`).join('');
    $$('#rail .rs').forEach(b => b.onclick = () => go(+b.dataset.s));
    const on = $('#rail .rs.on'); if (on) { const r = $('#rail'); r.scrollLeft = on.offsetLeft - r.offsetLeft - r.clientWidth / 2 + on.clientWidth / 2; }
    $('#topStep').textContent = S.step; $('#topTotal').textContent = STEPS.length;
  }

  const STORY = { WR: 'hk', NK: 'hk', QP: 'mj', CC: 'mj', PM: 'pm', DR: 'ja', JA: 'ja' };
  function coOf(s) { if (s.v) return STORY[s.v]; if (s.id === 9 || s.id === 7) return 'pm'; if (s.id === 14) return 'mj'; return 'lab'; }
  const CONAME = { hk: 'Harry & Karen', mj: 'Mark & Juliet', pm: 'The Prime Minister', ja: 'Jamie & Aurelia' };
  function go(id, scroll = true) {
    const st = STEPS.find(s => s.id === id); if (!st) return;
    cur = st; S.step = id; save();
    renderRail();
    const co = coOf(st); document.body.dataset.co = co; $('#bigNum').textContent = String(st.id).padStart(2, '0');
    $('#stepKicker').innerHTML = `Крок ${st.id} з ${STEPS.length}${CONAME[co] ? ` <span class="cobadge">${CONAME[co]}</span>` : ''} <span>${esc(st.sub.replace(/^[^·]+ · (?=Clip)/, ''))}</span>`;
    $('#stepTitle').textContent = st.title;
    $('#how').innerHTML = `<span class="kicker">Що робимо на цьому кроці</span><ol>${st.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>`;
    if (st.v) {
      $('#screen').style.display = ''; $('#leftText').style.display = 'none'; $('#leftText').innerHTML = '';
      const v = VIDEOS[st.v];
      $('#clipbar').style.display = '';
      $('#clipbar').innerHTML = `<span>▶ ${fmtT(st.start)}–${fmtT(st.end)} (${fmtT(st.end - st.start)})${st.pause ? ' · пауза на ' + fmtT(st.pause) : ''}</span><span class="sp"></span><button class="btn sm ghost" id="replay">↺ З початку</button>`;
      $('#replay').onclick = () => cueClip(st, true);
      $('#words').style.display = st.words ? '' : 'none';
      $('#words').innerHTML = st.words ? `<span class="kicker">Слова цього фрагмента</span><dl>${st.words.map(w => `<dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd>`).join('')}</dl><div class="src">${esc(v.ep)} · ${esc(v.name)} · <a href="${v.url}" target="_blank" rel="noopener">${esc(v.src)}</a> · субтитри — кнопка CC</div>` : '';
      cueClip(st, false);
    } else {
      if (player && player.pauseVideo) try { player.pauseVideo(); } catch (e) {}
      $('#screen').style.display = 'none'; $('#clipbar').style.display = 'none'; $('#words').style.display = 'none';
      $('#leftText').style.display = '';
      $('#leftText').innerHTML = st.left === '__VOCAB__' ? vocabLeft() : st.left;
    }
    $('#tasks').innerHTML = st.tasks.map((t, i) => card(t, i)).join('');
    st.tasks.filter(t => t.type === 'build').forEach(t => buildWC(t.key));
    $$('#tasks .tfoot').forEach(ft => { const k = ft.dataset.part; if (!S.checked[k]) return; const scope = ft.closest('.then') || ft.closest('.tcard'); const res = check(k, scope); if (res) { const sc = $('.score', ft); sc.textContent = scoreText(res[0], res[1]); sc.className = 'score ' + (res[0] === res[1] ? 'win' : res[0] / res[1] >= 0.5 ? 'mid' : 'low'); } });
    $('#prevTop').disabled = $('#prevBot').disabled = id === 1;
    const last = id === STEPS.length;
    $('#nextTop').textContent = last ? 'Готово ✓' : 'Далі';
    $('#nextBot').textContent = last ? 'Завершити урок ✓' : 'Готово, далі';
    if (scroll) $('#lesson').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const next = () => { S.done[cur.id] = true; save(); if (cur.id < STEPS.length) go(cur.id + 1); else { renderRail(); $('#nextBot').textContent = 'Урок пройдено ✓'; } };
  const prev = () => { if (cur.id > 1) go(cur.id - 1); };
  $('#nextTop').onclick = next; $('#nextBot').onclick = next; $('#prevTop').onclick = prev; $('#prevBot').onclick = prev;

  function vocabLeft() {
    return `<span class="kicker">Лексика</span><h3>Words of the lesson</h3><p>Ключові слова уроку. Картки з прикладами й тренування — у розділі «Словник».</p>` +
      VOCAB_A.concat(VOCAB_B).map(sl => `<h4>${esc(sl.cat)}</h4><dl>${sl.items.map(it => `<dt>${esc(it.w)}</dt><dd>${esc(it.ua)}</dd>`).join('')}</dl>`).join('');
  }

  /* ---------- task cards ---------- */
  function card(t, i) {
    const parts = [part(t, t.key)];
    if (t.then) parts.push(`<div class="then"><div class="th">${esc(t.then.title)}</div>${part(t.then, t.key + 'x')}</div>`);
    const ph = cur && cur.v ? t.phase : 'after', label = cur && cur.v ? PHASE[t.phase] : 'Практика';
    return `<article class="tcard" id="p-${t.key}"><div class="th1"><span class="letter">${LET[i]}</span><span class="phase ph-${ph}">${label}</span></div><h3>${esc(t.title)}</h3>${parts.join('')}</article>`;
  }
  /* deterministic shuffle so the right answer is never "always first" */
  function perm(key, n) {
    let h = 2166136261; for (const c of key) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1103515245) + 12345 >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const inp = (k, cls = '', ph = '') => `<input type="text" class="inl ${cls}" data-k="${k}" value="${esc(getI(k) || '')}" placeholder="${esc(ph)}" autocomplete="off" spellcheck="false">`;
  const ta = (k, ph = '', rows = 2) => `<textarea data-k="${k}" rows="${rows}" placeholder="${esc(ph)}">${esc(getI(k) || '')}</textarea>`;
  const chipRow = (chips, cls = '') => `<div class="chiprow ${cls}">${chips.map(c => `<button type="button" data-chip="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
  const btnOpts = (k, opts, pk, keep) => `<div class="opts" data-ok="${k}">${(keep ? [...opts.keys()] : perm(pk || k, opts.length)).map(i => `<button type="button" class="opt${getI(k) === i ? ' sel' : ''}" data-i="${i}">${esc(opts[i])}</button>`).join('')}</div>`;
  const selOpts = (k, opts, pk) => `<select data-k="${k}"><option value="">— оберіть —</option>${perm(pk || k, opts.length).map(i => `<option value="${i}"${getI(k) === String(i) ? ' selected' : ''}>${esc(opts[i])}</option>`).join('')}</select>`;
  const fb = () => `<div class="fb"></div>`;
  const foot = k => `<div class="tfoot" data-part="${k}"><button class="btn sm" data-act="check">Перевірити</button><button class="btn sm ghost" data-act="reset">Спробувати ще раз</button><span class="sp"></span><span class="score"></span></div>`;
  const quizItems = () => QUIZ.map(q => ({ q: q.q, opts: q.o, a: q.a, why: q.why }));

  function part(t, k) {
    const intro = t.intro ? `<div class="intro">${t.intro}</div>` : '';
    let body = '', hasFoot = true;
    switch (t.type) {
      case 'choose': {
        const items = t.quiz ? quizItems() : t.items;
        body = items.map((it, i) => { const opts = it.opts || t.options; const kk = `${k}-${i}`; return `<div class="qrow" data-row="${kk}"><div class="q">${t.quiz ? (i + 1) + '. ' : ''}${esc(it.q)}</div>${t.select ? selOpts(kk, opts, it.opts ? kk : k) : btnOpts(kk, opts, it.opts ? kk : k, t.keep)}${fb()}</div>`; }).join('');
        break;
      }
      case 'gaps': {
        const bank = t.bank ? `<div class="bankrow"><span class="kicker">Банк слів · натисніть, щоб вставити</span>${chipRow(t.bank, 'bankchips')}</div>` : '';
        const rows = t.items.map((it, i) => { const html = esc(it.s).replace(/\{(\d)\}/g, (_, j) => { const a0 = it.a[j][0]; const isNum = /^[\d.,]+$/.test(a0); return inp(`${k}-${i}-${j}`, isNum ? 'n' : (t.wide || a0.length > 12 ? 'w' : ''), t.hints && !isNum ? a0[0] + '…' : ''); }); return t.table ? `<tr data-row="${k}-${i}"><td>${esc(it.label || '')}</td><td>${html}${fb()}</td></tr>` : `<div class="qrow" data-row="${k}-${i}">${it.label ? `<div class="q glabel">${esc(it.label)}</div>` : ''}${html}${fb()}</div>`; }).join('');
        body = bank + (t.table ? `<table class="trk">${rows}</table>` : rows);
        break;
      }
      case 'regex':
        body = t.items.map((it, i) => `<div class="qrow" data-row="${k}-${i}"><div class="q">${esc(it.q)}</div><input type="text" class="inl full" data-k="${k}-${i}" value="${esc(getI(k + '-' + i) || '')}" autocomplete="off" spellcheck="false">${fb()}</div>`).join('');
        break;
      case 'errors':
        body = t.items.map((it, i) => `<div class="qrow" data-row="${k}-${i}"><div class="q wrongline">${esc(it.s)}</div><input type="text" class="inl full" data-k="${k}-${i}" value="${esc(getI(k + '-' + i) || '')}" placeholder="Correct sentence…" autocomplete="off" spellcheck="false">${fb()}</div>`).join('');
        break;
      case 'order': {
        const seq = getI(k + '-seq') || [];
        body = `<div class="ord" data-ord="${k}">${perm(k, t.items.length).map(i => { const p = seq.indexOf(i); return `<button type="button" data-o="${i}" class="${p > -1 ? 'picked' : ''}"><i>${p > -1 ? p + 1 : ''}</i><span>${esc(t.items[i].t)}</span><em class="why"></em></button>`; }).join('')}</div>`;
        break;
      }
      case 'free':
        body = (t.chips ? chipRow(t.chips) : '') + t.items.map((it, i) => `<div class="qrow" data-row="${k}-${i}"><div class="q"><b>${esc(it.q)}</b></div>${ta(`${k}-${i}`, it.ph || '')}${fb()}</div>`).join('');
        break;
      case 'build':
        body = (t.chips ? chipRow(t.chips) : '') + t.steps.map(x => `<div class="step qrow" data-row="${k}-${x.k}"><label>${esc(x.label)}</label>${ta(`${k}-${x.k}`, x.ph)}${fb()}</div>`).join('') +
          `<div class="wc" data-wc="${k}">Слів: 0</div><div class="qrow" data-row="${k}-all">${fb()}</div><div class="buildacts"><button class="btn sm ghost" data-act="copy" data-b="${k}">Скопіювати текст</button>${t.cards ? `<button class="btn sm" data-act="show" data-b="${k}">Показати мої картки</button>` : ''}<span class="score" data-msg="${k}"></span></div>`;
        break;
    }
    return intro + body + (hasFoot ? foot(k) : '');
  }

  /* ---------- checking ---------- */
  function partDef(k) {
    for (const st of STEPS) for (const t of st.tasks) { if (t.key === k) return t; if (t.then && t.key + 'x' === k) return t.then; }
  }
  const GLOBAL = [
    [/\bwould you mind (to|if i will)\b/i, 'Would you mind + -ing (waiting) або Would you mind if I + минулий час (left).'],
    [/\bcould you (please )?to\b/i, 'Після could / can — дієслово без to: Could you send…'],
    [/\bexplain (me|us|him|her|them)\b/i, 'explain sth to sb: explain the plan to me, не explain me.'],
    [/\bsay (me|us|him|her|them)\b/i, 'tell me / tell us — не say me.'],
    [/\bsuggest(ed)? (you|him|her|them) to\b/i, 'suggest that you… або suggest + -ing, не suggest you to.'],
    [/\b(i|we|they) (am|are) agree\b/i, 'I agree / we agree — без am / are.'],
    [/\bdiscuss about\b/i, 'discuss sth — без about.'],
    [/\bdespite of\b/i, 'despite sth або in spite of sth.'],
    [/\bmore (better|stronger|bigger|easier|harder)\b/i, 'Порівняльний ступінь уже є: better / stronger, без more.'],
    [/\ba bit (nice|good|great|beautiful|lovely|happy|perfect|amazing|wonderful|fantastic)\b/i, 'a bit — з негативними словами (a bit late). Для позитивних — quite / rather.'],
    [/\ba quite\b/i, 'Порядок слів: quite a long time, не a quite long time.'],
    [/\bi'?d rather you (don't|won't|do not)\b/i, "I'd rather you + минулий час: I'd rather you didn't."],
    [/\bin (the )?christmas\b/i, 'at Christmas — на Різдво.'],
    [/\bthanks? for (help|support|everything you did)\b/i, 'thank you for your help / support — з присвійним словом.']
  ];
  const words = s => (String(s).match(/[A-Za-z0-9][A-Za-z0-9'’$%.,-]*/g) || []).length;
  function ruleCheck(text, checks, extra = []) {
    const v = String(text || '').trim(); const out = [];
    if (!v) return { empty: true, lines: [['no', 'Порожньо — спершу напишіть відповідь.']] };
    if (!/[a-z]/i.test(v) || /[а-яіїєґ]{3,}/i.test(v)) out.push(['no', 'Пишіть англійською.']);
    const low = v.toLowerCase().replace(/[’‘]/g, "'");
    (checks || []).forEach(c => { let ok = new RegExp(c.re, 'i').test(low); if (c.neg) ok = !ok; out.push([ok ? 'ok' : 'no', ok ? c.ok : c.no]); });
    extra.forEach(e => out.push(e));
    let gram = 0; GLOBAL.forEach(([re, msg]) => { if (re.test(low)) { out.push(['no', msg]); gram++; } });
    if (!gram) out.push(['ok', 'Типових граматичних помилок не знайдено.']);
    return { lines: out };
  }
  const fbList = r => `<ul class="fbl">${r.lines.map(([c, m]) => `<li class="${c}">${c === 'ok' ? '✓' : '✗'} ${esc(m)}</li>`).join('')}</ul>`;
  const modelBox = (txt, label = 'Приклад') => `<div class="model on"><b>${label}</b>${esc(txt)}</div>`;
  const setFb = (scope, row, html) => { const el = $(`[data-row="${row}"] .fb`, scope); if (el) el.innerHTML = html; };
  const rightLine = (txt, why) => `<div class="fix">Правильно: <b>${esc(txt)}</b>${why ? ` <span>— ${esc(why)}</span>` : ''}</div>`;
  const whyLine = why => why ? `<div class="whyok">${esc(why)}</div>` : '';

  function check(k, scope) {
    const t = partDef(k); let r = 0, n = 0;
    $$(`[data-row^="${k}-"] .fb`, scope).forEach(f => f.innerHTML = '');
    if (t.type === 'choose') {
      const items = t.quiz ? quizItems() : t.items;
      items.forEach((it, i) => {
        n++; const kk = `${k}-${i}`; const opts = it.opts || t.options;
        let v;
        if (t.select) { const f = $(`[data-k="${kk}"]`, scope); v = f.value === '' ? undefined : +f.value; f.classList.remove('good', 'bad'); f.classList.add(v === it.a ? 'good' : 'bad'); }
        else { v = getI(kk); $$(`[data-ok="${kk}"] .opt`, scope).forEach(b => { const j = +b.dataset.i; b.classList.remove('right', 'wrong', 'correct'); if (j === it.a) b.classList.add(v === it.a ? 'right' : 'correct'); else if (j === v) b.classList.add('wrong'); }); }
        if (v === it.a) { r++; setFb(scope, kk, whyLine(it.why)); }
        else setFb(scope, kk, (v === undefined ? '<div class="fix">Немає відповіді.</div>' : '') + rightLine(opts[it.a], it.why));
      });
    } else if (t.type === 'gaps') {
      t.items.forEach((it, i) => {
        const wrong = [];
        it.a.forEach((alts, j) => {
          n++; const f = $(`[data-k="${k}-${i}-${j}"]`, scope);
          const v = norm(f.value); const ok = v !== '' && alts.some(a => norm(a) === v || (/^[\d.,]+$/.test(a) && numNorm(a) === numNorm(v)));
          f.classList.remove('good', 'bad'); f.classList.add(ok ? 'good' : 'bad'); if (ok) r++; else wrong.push(alts[0]);
        });
        setFb(scope, `${k}-${i}`, wrong.length ? rightLine(wrong.join(' · '), it.why) : whyLine(it.why));
      });
    } else if (t.type === 'regex') {
      t.items.forEach((it, i) => {
        n++; const f = $(`[data-k="${k}-${i}"]`, scope); const v = norm(f.value);
        const rules = it.re.map(x => typeof x === 'string' ? { p: x, m: x } : x);
        const res = rules.map(x => [new RegExp(x.p, 'i').test(v), x.m]);
        const ok = v.length > 6 && res.every(x => x[0]); f.classList.remove('good', 'bad'); f.classList.add(ok ? 'good' : 'bad'); if (ok) r++;
        const lines = v ? res.map(([o, m]) => [o ? 'ok' : 'no', (o ? 'Є: ' : 'Бракує: ') + m]) : [['no', 'Порожньо — спершу напишіть відповідь.']];
        const g = v ? ruleCheck(f.value, []).lines.filter(l => l[0] === 'no') : [];
        setFb(scope, `${k}-${i}`, fbList({ lines: lines.concat(g) }) + modelBox(it.model, ok ? 'Можна й так' : 'Як правильно'));
      });
    } else if (t.type === 'errors') {
      t.items.forEach((it, i) => {
        n++; const f = $(`[data-k="${k}-${i}"]`, scope); const v = norm(f.value).replace(/ %/g, '%');
        const ok = it.a.some(a => norm(a).replace(/ %/g, '%') === v); f.classList.remove('good', 'bad'); f.classList.add(ok ? 'good' : 'bad'); if (ok) r++;
        setFb(scope, `${k}-${i}`, ok ? whyLine(it.why) : rightLine(it.a[0], it.why));
      });
    } else if (t.type === 'order') {
      const seq = getI(k + '-seq') || [];
      $$(`[data-ord="${k}"] button`, scope).forEach(b => {
        n++; const i = +b.dataset.o, p = seq.indexOf(i); b.classList.remove('good', 'bad');
        const ok = p === i; b.classList.add(ok ? 'good' : 'bad'); if (ok) r++;
        $('.why', b).innerHTML = `${ok ? '' : `<span class="pos">${p > -1 ? 'у вас: ' + (p + 1) + ' · ' : ''}правильно: ${i + 1}</span>`}${esc(t.items[i].why)}`;
      });
    } else if (t.type === 'free') {
      t.items.forEach((it, i) => { const res = ruleCheck(getI(`${k}-${i}`), it.checks); const okc = res.lines.filter(l => l[0] === 'ok').length; n += res.lines.length; r += okc; setFb(scope, `${k}-${i}`, fbList(res) + (res.empty ? '' : modelBox(it.model))); });
    } else if (t.type === 'build') {
      t.steps.forEach(x => { const res = ruleCheck(getI(`${k}-${x.k}`), x.checks); n += res.lines.length; r += res.lines.filter(l => l[0] === 'ok').length; setFb(scope, `${k}-${x.k}`, fbList(res)); });
      const wc = words(buildText(k, ' ')); const [lo, hi] = t.wc;
      setFb(scope, `${k}-all`, fbList({ lines: [wc >= lo && wc <= hi ? ['ok', `${wc} слів — якраз.`] : ['no', `${wc} слів — орієнтир ${lo}–${hi}.`]] }) + modelBox(t.cards ? t.model.split(' / ').join('\n') : t.model, 'Приклад'));
    }
    return n ? [r, n] : null;
  }
  function pickBtn(box, k, i) { setI(k, i); $$('.opt', box).forEach(b => { b.classList.toggle('sel', +b.dataset.i === i); b.classList.remove('right', 'wrong', 'correct'); }); }
  function scoreText(r, n) {
    const p = r / n;
    return `${r} / ${n} · ` + (p === 1 ? 'Perfect. Усе правильно ✓' : p >= 0.75 ? 'Сильно — гляньте на червоне' : p >= 0.5 ? 'Непогано — розберіть пояснення' : 'Перегляньте пояснення і спробуйте ще раз');
  }

  /* ---------- events in tasks ---------- */
  let lastField = null;
  document.addEventListener('focusin', e => { if (e.target.matches('#tasks textarea, #tasks input[type=text]')) lastField = e.target; });
  document.addEventListener('input', e => { const f = e.target; if (f.dataset && f.dataset.k && f.type !== 'checkbox') { setI(f.dataset.k, f.value); f.classList.remove('good', 'bad'); const b = f.closest('.tcard'); if (b && $('[data-wc]', b)) buildWC($('[data-wc]', b).dataset.wc); } });
  document.addEventListener('change', e => { const f = e.target; if (!f.dataset || !f.dataset.k) return; if (f.type === 'checkbox') setI(f.dataset.k, f.checked); else if (f.tagName === 'SELECT') { setI(f.dataset.k, f.value); f.classList.remove('good', 'bad'); } });

  $('#tasks').addEventListener('click', e => {
    const gs = e.target.closest('[data-goto-step]'); if (gs) { go(+gs.dataset.gotoStep); return; }
    const cardEl = e.target.closest('.tcard'); if (!cardEl) return;
    const o = e.target.closest('.opt');
    if (o) { const box = o.closest('[data-ok]'); pickBtn(box, box.dataset.ok, +o.dataset.i); return; }
    const ob = e.target.closest('[data-ord] button');
    if (ob) { const k = ob.closest('[data-ord]').dataset.ord; const seq = getI(k + '-seq') || []; const i = +ob.dataset.o; const p = seq.indexOf(i); if (p > -1) seq.splice(p, 1); else seq.push(i); setI(k + '-seq', seq); $$('button', ob.parentNode).forEach(b => { const q = seq.indexOf(+b.dataset.o); b.classList.toggle('picked', q > -1); b.classList.remove('good', 'bad'); $('i', b).textContent = q > -1 ? q + 1 : ''; $('.why', b).innerHTML = ''; }); return; }
    const ch = e.target.closest('[data-chip]');
    if (ch) {
      const scope = ch.closest('.then') || cardEl;
      let f = lastField && scope.contains(lastField) ? lastField : null;
      if (!f) f = $$('input[type=text], textarea', scope).find(x => !x.value) || $('input[type=text], textarea', scope);
      if (!f) return;
      const isBank = ch.closest('.bankchips');
      const c = ch.dataset.chip.replace(/…$/, '').replace(/ …ing$/, '');
      if (isBank) f.value = c; else { const sep = f.value && !/\s$/.test(f.value) ? ' ' : ''; f.value += sep + c + ' '; }
      setI(f.dataset.k, f.value); f.classList.remove('good', 'bad');
      if (isBank) { const all = $$('input[type=text]', scope); const nx = all[all.indexOf(f) + 1]; (nx || f).focus(); } else f.focus();
      return;
    }
    const act = e.target.closest('[data-act]'); if (!act) return;
    const a = act.dataset.act;
    if (a === 'copy') { const bk = act.dataset.b; const t = partDef(bk); const txt = buildText(bk, t.cards ? '\n' : ' '); const m = $(`[data-msg="${bk}"]`); (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => m.textContent = 'Скопійовано ✓', () => m.textContent = 'Не вдалося скопіювати'); return; }
    if (a === 'show') { showCards(act.dataset.b); return; }
    const ft = act.closest('.tfoot'); const k = ft.dataset.part; const scope = ft.closest('.then') || cardEl;
    if (a === 'reset') {
      Object.keys(S.inputs).filter(x => x === k + '-seq' || x.startsWith(k + '-')).forEach(x => delete S.inputs[x]); delete S.checked[k]; save();
      const t = partDef(k); const holder = ft.closest('.then') || cardEl;
      if (holder.classList.contains('then')) holder.innerHTML = `<div class="th">${esc(t.title)}</div>` + part(t, k);
      else { const st = cur; const idx = st.tasks.findIndex(x => x.key === k); cardEl.outerHTML = card(st.tasks[idx], idx); }
      return;
    }
    const res = check(k, scope); S.checked[k] = true; save();
    const sc = $('.score', ft);
    if (res) { sc.textContent = scoreText(res[0], res[1]); sc.className = 'score ' + (res[0] === res[1] ? 'win' : res[0] / res[1] >= 0.5 ? 'mid' : 'low'); sc.classList.remove('pop'); void sc.offsetWidth; sc.classList.add('pop'); }
  });

  function buildText(k, sep) { const t = partDef(k); return t.steps.map(x => (getI(`${k}-${x.k}`) || '').trim()).filter(Boolean).join(sep); }
  function buildWC(k) {
    const el = $(`[data-wc="${k}"]`); if (!el) return; const t = partDef(k);
    el.textContent = `Слів: ${words(buildText(k, ' '))} · орієнтир ${t.wc[0]}–${t.wc[1]}`;
  }

  /* ---------- cue-card player ---------- */
  function showCards(k) {
    const t = partDef(k);
    const cards = t.steps.map(x => (getI(`${k}-${x.k}`) || '').trim()).filter(Boolean);
    const list = cards.length ? cards : t.model.split(' / ');
    let i = 0;
    const ov = document.createElement('div'); ov.className = 'cueplay'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Ваші картки');
    const draw = () => { ov.innerHTML = `<button class="cx" aria-label="Закрити">✕</button><div class="cuecard big" tabindex="0">${esc(list[i])}</div><div class="cuenav"><span>${cards.length ? '' : 'Ви ще нічого не написали — ось приклад. '}${i + 1} / ${list.length}</span><button class="btn sm ghost" data-c="-1">←</button><button class="btn sm" data-c="1">${i < list.length - 1 ? 'Наступна картка' : 'Ще раз'}</button></div>`;
      $('.cx', ov).onclick = close; $$('[data-c]', ov).forEach(b => b.onclick = () => { i = (i + +b.dataset.c + list.length) % list.length; draw(); });
      $('.cuecard', ov).onclick = () => { i = (i + 1) % list.length; draw(); }; $('.cuecard', ov).focus(); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); i = (i + 1) % list.length; draw(); } if (e.key === 'ArrowLeft') { i = (i - 1 + list.length) % list.length; draw(); } };
    function close() { ov.remove(); document.removeEventListener('keydown', key); }
    document.addEventListener('keydown', key); document.body.appendChild(ov); draw();
  }

  /* ---------- notes ---------- */
  function carousel(el, data) {
    let i = 0;
    el.innerHTML = data.map((sl, si) => `<div class="slide${si ? '' : ' on'}"><div class="hd"><h4 class="kicker" style="color:var(--deal)">${esc(sl.cat)}</h4><span class="kicker">${si + 1} / ${data.length}</span></div><div class="cards">${sl.items.map(it => `<div class="vc"><div class="w">${esc(it.w)}</div><div class="ua">${esc(it.ua)}</div><div class="p"><b>PATTERN</b>${esc(it.p)}</div>${it.clip ? `<div class="clip">${esc(it.clip)}</div>` : ''}<ul>${it.ex.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="tip">💡 ${esc(it.tip)}</div></div>`).join('')}</div></div>`).join('') +
      `<div class="carnav"><button class="btn sm ghost" data-d="-1">←</button><div class="dots">${data.map((_, j) => `<i data-j="${j}" class="${j ? '' : 'on'}"></i>`).join('')}</div><button class="btn sm ghost" data-d="1">→</button></div>`;
    const to = j => { i = (j + data.length) % data.length; $$('.slide', el).forEach((s, x) => s.classList.toggle('on', x === i)); $$('.dots i', el).forEach((d, x) => d.classList.toggle('on', x === i)); };
    $$('[data-d]', el).forEach(b => b.onclick = () => to(i + +b.dataset.d));
    $$('.dots i', el).forEach(d => d.onclick = () => to(+d.dataset.j));
  }
  function renderNotes() {
    $('#n-intro').innerHTML = INTRO_LEFT; $('#n-req').innerHTML = REQ_LEFT; $('#n-soft').innerHTML = SOFT_LEFT; $('#n-tags').innerHTML = TAGS_LEFT; $('#n-stand').innerHTML = STAND_LEFT; $('#n-cards').innerHTML = CARDS_LEFT;
    carousel($('#carA'), VOCAB_A); carousel($('#carB'), VOCAB_B);
    $('#bank').innerHTML = PHRASES.map(g => `<div><h4>${esc(g.h)}</h4>${g.p.map(p => `<div>${esc(p)}</div>`).join('')}</div>`).join('');
    $('#srcList').innerHTML = Object.values(VIDEOS).map(v => `<li>${esc(v.name)} · ${esc(v.story)} · <a href="${v.url}" target="_blank" rel="noopener">${esc(v.src)}</a></li>`).join('');
  }

  /* ---------- cards ---------- */

  /* ---------- keys ---------- */
  function keyOf(t) {
    switch (t.type) {
      case 'choose': { const items = t.quiz ? quizItems() : t.items; return '<ol>' + items.map(it => `<li>${esc(it.q)} — <b>${esc((it.opts || t.options)[it.a])}</b></li>`).join('') + '</ol>'; }
      case 'gaps': return '<ol>' + t.items.map(it => `<li>${(it.label ? esc(it.label) + ': ' : '') + esc(it.s).replace(/\{(\d)\}/g, (_, j) => '<b>' + esc(it.a[j].join(' / ')) + '</b>').replace(/ \([^)]*\)/g, '')}</li>`).join('') + '</ol>';
      case 'regex': case 'free': return '<ol>' + t.items.map(it => `<li>${esc(it.q)} → ${esc(it.model)}</li>`).join('') + '</ol>';
      case 'errors': return '<ol>' + t.items.map(it => `<li>${esc(it.a[0])}</li>`).join('') + '</ol>';
      case 'order': return '<ol>' + t.items.map(x => `<li><b>${esc(x.t)}</b> <span style="color:var(--muted)">${esc(x.why)}</span></li>`).join('') + '</ol>';
      case 'build': return `<p>${esc(t.model).replace(/ \/ /g, '<br>')}</p>`;
      default: return '<p>Відповіді — ваші.</p>';
    }
  }
  function renderKeys() {
    $('#keys').innerHTML = STEPS.map(st => `<div class="note"><span class="kicker">Крок ${st.id} · ${esc(st.sub)}</span><h3>${esc(st.title)}</h3>${st.tasks.map((t, i) => `<h4>${LET[i]} · ${esc(t.title)}</h4>${keyOf(t)}${t.then ? `<h4>${LET[i]} · ${esc(t.then.title)}</h4>${keyOf(t.then)}` : ''}`).join('')}</div>`).join('');
  }

  /* ---------- hero deck ---------- */
  (function deck() {
    const d = $('#deck'); if (!d) return; const cs = $$('.cuecard', d); let i = 0;
    const lay = () => { cs.forEach((c, j) => { const p = (j - i + cs.length) % cs.length; c.style.zIndex = cs.length - p; c.dataset.p = p; }); $('#deckN').textContent = `${i + 1} / ${cs.length}`; };
    d.onclick = () => { const top = cs[i]; top.classList.add('out'); setTimeout(() => { top.classList.remove('out'); i = (i + 1) % cs.length; lay(); }, 380); };
    lay();
  })();

  /* ---------- init ---------- */
  renderNotes(); renderKeys();
  go(STEPS.some(s => s.id === S.step) ? S.step : 1, false);
})();
