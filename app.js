const app = document.getElementById('app');
const KEY = 'anglictina-v1', DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];
let state = {words:{}, ok:0, total:0};
try { state = Object.assign(state, JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const today = () => new Date().setHours(0,0,0,0);

function el(tag, text, cls, onclick) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  if (onclick) e.onclick = onclick;
  return e;
}
function screen(title, ...nodes) {
  app.replaceChildren(el('h1', title), ...nodes);
  if (title !== 'Moje angličtina') app.append(el('button', '← Zpět', 'alt', home));
}
function say(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) return alert('Tento prohlížeč neumí přehrát hlas.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB'; u.rate = rate;
  speechSynthesis.speak(u);
}
const score = good => { state.total++; if (good) state.ok++; save(); };

// Karty k opakování: všechny splatné + nejvýš 10 nových
function dueWords() {
  const due = WORDS.filter(w => state.words[w[0]] && state.words[w[0]].due <= today());
  const fresh = WORDS.filter(w => !state.words[w[0]]).slice(0, 10);
  return [...shuffle(due), ...fresh];
}
function home() {
  const learned = Object.values(state.words).filter(w => w.box >= 3).length;
  const pct = state.total ? Math.round(100 * state.ok / state.total) : 0;
  screen('Moje angličtina',
    el('div', `Naučená slovíčka: ${learned} / ${WORDS.length} · úspěšnost ${pct} %`, 'muted'),
    el('button', `📚 Slovíčka (${dueWords().length})`, '', () => cards(dueWords())),
    el('button', '🎧 Poslech', '', () => listening(shuffle(WORDS).slice(0, 10), 0)),
    el('button', '🧩 Skládání vět', '', () => builder(shuffle(SENTENCES).slice(0, 6), 0)),
    el('button', '✏️ Gramatika', '', () => grammar(shuffle(GRAMMAR).slice(0, 8), 0)));
}
function done() { screen('Hotovo 👏', el('div', 'Pro tuto chvíli máte splněno.', 'card')); }

function cards(queue) {
  if (!queue.length) return done();
  const [en, cz, ex] = queue[0];
  const card = el('div', '', 'card');
  card.append(el('div', cz, 'big'), el('div', 'Řekněte to anglicky', 'muted'));
  const show = el('button', 'Ukázat odpověď', '', () => {
    card.replaceChildren(el('div', en, 'big'), el('div', cz, 'muted'), el('p', ex));
    const rate = knew => {
      const box = knew ? Math.min((state.words[en]?.box || 0) + 1, 5) : 0;
      state.words[en] = {box, due: today() + GAPS[box] * DAY};
      score(knew);
      cards(knew ? queue.slice(1) : [...queue.slice(1), queue[0]]);
    };
    show.replaceWith(
      el('button', '🔊 Přehrát', 'alt', () => say(`${en}. ${ex}`)),
      el('button', '✅ Věděl jsem', '', () => rate(true)),
      el('button', '🔁 Nevěděl jsem', 'alt', () => rate(false)));
  });
  screen(`Slovíčka · zbývá ${queue.length}`, card, show);
}

const norm = s => s.toLowerCase().replace(/[^a-z' ]/g, '').replace(/\s+/g, ' ').trim();
function listening(list, i) {
  if (i >= list.length) return done();
  const [en, cz, ex] = list[i];
  const input = el('input'); input.placeholder = 'Napište slovo, které slyšíte';
  input.autocapitalize = 'off'; input.autocomplete = 'off'; input.spellcheck = false;
  const out = el('div', '', 'card'); out.hidden = true;
  const check = el('button', 'Zkontrolovat', '', () => {
    const good = norm(input.value) === norm(en);
    score(good); out.hidden = false;
    out.replaceChildren(el('div', good ? 'Správně!' : 'Správná odpověď:', good ? 'ok' : 'bad'),
      el('div', en, 'big'), el('div', cz, 'muted'), el('p', ex));
    check.textContent = 'Další'; check.onclick = () => listening(list, i + 1);
  });
  input.onkeydown = e => { if (e.key === 'Enter') check.click(); };
  screen(`Poslech ${i + 1}/${list.length}`,
    el('button', '🔊 Přehrát slovo', '', () => say(en)),
    el('button', '🐢 Pomalu', 'alt', () => say(en, 0.5)),
    el('button', '💬 Ve větě', 'alt', () => say(ex)),
    input, check, out);
}

function builder(list, i) {
  if (i >= list.length) return done();
  const [cz, en] = list[i];
  const answer = el('div', '', 'chips card'), pool = el('div', '', 'chips');
  const out = el('div', '', 'card'); out.hidden = true;
  shuffle(en.split(' ')).forEach(word => {
    const b = el('button', word, 'alt');
    b.onclick = () => (b.parentNode === pool ? answer : pool).append(b);
    pool.append(b);
  });
  const check = el('button', 'Zkontrolovat', '', () => {
    const good = [...answer.children].map(b => b.textContent).join(' ') === en;
    score(good); out.hidden = false;
    out.replaceChildren(el('div', good ? 'Správně!' : 'Správně je:', good ? 'ok' : 'bad'),
      el('p', en), el('button', '🔊 Přehrát', 'alt', () => say(en)));
    check.textContent = 'Další'; check.onclick = () => builder(list, i + 1);
  });
  screen(`Věty ${i + 1}/${list.length}`, el('div', cz, 'card big'), answer, pool, check, out);
}

function grammar(list, i) {
  if (i >= list.length) return done();
  const [q, right, wrong, why] = list[i];
  const box = el('div'), out = el('div', '', 'card'); out.hidden = true;
  shuffle([right, ...wrong]).forEach(option => box.append(el('button', option, 'alt', () => {
    const good = option === right;
    score(good); out.hidden = false;
    [...box.children].forEach(b => b.disabled = true);
    out.replaceChildren(el('div', good ? 'Správně!' : `Správně je: ${right}`, good ? 'ok' : 'bad'),
      el('p', why), el('button', 'Další', '', () => grammar(list, i + 1)));
  })));
  screen(`Gramatika ${i + 1}/${list.length}`, el('div', q, 'card big'), box, out);
}

home();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
