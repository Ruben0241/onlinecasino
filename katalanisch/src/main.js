import { Chess } from 'chess.js';
import { Chessground } from 'chessground';
import { GROUPS, IDEAS } from './lines.js';
import { buildRepertoire, posKey } from './repertoire.js';

const { lines: LINES, comments: COMMENTS } = buildRepertoire();
const $ = (s) => document.querySelector(s);

// ---------- Hilfen ----------
const DE = { N: 'S', B: 'L', R: 'T', Q: 'D', K: 'K' };
const de = (san) => san.replace(/[NBRQK]/g, (c) => DE[c]);
const lineById = Object.fromEntries(LINES.map((l) => [l.id, l]));
const groupName = Object.fromEntries(GROUPS.map((g) => [g.id, g.name]));

function dests(chess) {
  const d = new Map();
  for (const m of chess.moves({ verbose: true })) {
    if (!d.has(m.from)) d.set(m.from, []);
    d.get(m.from).push(m.to);
  }
  return d;
}

// ---------- Statistik (localStorage) ----------
const STORE = 'katalanisch-stats-v1';
let stats = JSON.parse(localStorage.getItem(STORE) || '{}');
const saveStats = () => localStorage.setItem(STORE, JSON.stringify(stats));
const st = (side, id) => ((stats[side] ??= {})[id] ??= { done: 0, clean: 0, errors: 0 });

// ---------- Einstellungen ----------
let settings = JSON.parse(localStorage.getItem('katalanisch-settings') || 'null') || {
  side: 'white',
  groups: GROUPS.map((g) => g.id),
  autoNext: false,
};
const saveSettings = () => localStorage.setItem('katalanisch-settings', JSON.stringify(settings));

// ---------- Zustand ----------
let mode = 'train'; // 'train' | 'learn'
let chess = new Chess();
let ground;
let target = null; // aktuell trainierte Linie
let ply = 0;
let lineErrors = 0;
let hintLevel = 0;
let finished = false;
let busy = false;
let learnLine = null;
let learnPly = 0;
let gen = 0; // verhindert veraltete Bot-Timer

// Linien, die zur aktuellen Stellung passen (inkl. Zugumstellungen)
function consistent(key, p, pool) {
  return pool.filter((l) => l.moves.length > p && l.moves[p].before === key);
}
const activePool = () => LINES.filter((l) => settings.groups.includes(l.group));

function bookMoves(key, p) {
  const all = consistent(key, p, LINES);
  const map = new Map();
  for (const l of all) {
    const m = l.moves[p];
    if (!map.has(m.san)) map.set(m.san, { ...m, lines: [] });
    map.get(m.san).lines.push(l);
  }
  return [...map.values()];
}

// Gewichtete Auswahl: schwache/neue Linien öfter
function weightOf(l) {
  const s = st(settings.side, l.id);
  return 1 + 3 / (1 + s.clean) + s.errors * 0.5;
}
function pickWeighted(arr) {
  const total = arr.reduce((a, l) => a + weightOf(l), 0);
  let r = Math.random() * total;
  for (const l of arr) if ((r -= weightOf(l)) <= 0) return l;
  return arr[arr.length - 1];
}

// ---------- Board ----------
function initBoard() {
  gen++;
  ground = Chessground($('#board'), {
    orientation: settings.side,
    movable: { free: false, color: settings.side, showDests: true, events: { after: onUserMove } },
    premovable: { enabled: false },
    animation: { enabled: true, duration: 220 },
    highlight: { lastMove: true, check: true },
    drawable: { enabled: true },
  });
}

function syncBoard(lastMove) {
  const turn = chess.turn() === 'w' ? 'white' : 'black';
  const userTurn = mode === 'train' && !finished && turn === settings.side && !busy;
  ground.set({
    fen: chess.fen(),
    turnColor: turn,
    orientation: mode === 'learn' ? (learnOrientation) : settings.side,
    check: chess.inCheck(),
    lastMove,
    movable: { color: userTurn ? settings.side : undefined, dests: userTurn ? dests(chess) : new Map() },
  });
}

// ---------- Training ----------
function startLine() {
  gen++;
  chess = new Chess();
  ply = 0; lineErrors = 0; hintLevel = 0; finished = false; busy = false;
  const pool = activePool().length ? activePool() : LINES;
  target = pickWeighted(pool);
  ground.setAutoShapes([]);
  syncBoard();
  setStatus('neutral', settings.side === 'white'
    ? 'Du hast Weiß. Spiele den Katalanen – beginne mit 1.d4.'
    : 'Du hast Schwarz. Verteidige dich gegen den Katalanen.');
  setComment('');
  renderMoveList();
  renderTarget(false);
  if (settings.side === 'black') botMove();
}

function botMove() {
  busy = true;
  syncBoard();
  const g = gen;
  setTimeout(() => {
    if (g !== gen || mode !== 'train') return;
    const key = posKey(chess.fen());
    if (!target || target.moves[ply]?.before !== key) {
      const pool = consistent(key, ply, activePool());
      target = pool.length ? pickWeighted(pool) : pickWeighted(consistent(key, ply, LINES));
    }
    const m = target.moves[ply];
    const mv = chess.move(m.san);
    ply++;
    busy = false;
    syncBoard([mv.from, mv.to]);
    renderMoveList();
    renderTarget(false);
    showComment();
    checkEnd() || setStatus('neutral', `Gegner spielt ${moveNo(ply - 1)}${de(mv.san)}. Dein Zug.`);
  }, 450);
}

function onUserMove(from, to) {
  if (mode === 'learn') return onLearnMove(from, to);
  const key = posKey(chess.fen());
  const book = bookMoves(key, ply);
  const probe = new Chess(chess.fen());
  let mv;
  try { mv = probe.move({ from, to, promotion: 'q' }); } catch { mv = null; }
  const hit = mv && book.find((b) => b.san === mv.san);
  ground.setAutoShapes([]);

  if (!hit) {
    lineErrors++;
    st(settings.side, target.id).errors++;
    saveStats();
    flash('bad');
    setStatus('bad', `${mv ? de(mv.san) : 'Dieser Zug'} gehört nicht zum Repertoire. Versuch es nochmal${hintLevel ? '' : ' – oder nimm einen Hinweis'}.`);
    setTimeout(() => syncBoard(lastMoveOf()), 250);
    return;
  }

  chess.move(mv.san);
  ply++;
  hintLevel = 0;
  // Ziel-Linie anpassen, falls der Nutzer eine andere Buchvariante gewählt hat
  if (!hit.lines.includes(target)) {
    const pref = hit.lines.filter((l) => settings.groups.includes(l.group));
    target = pickWeighted(pref.length ? pref : hit.lines);
  }
  flash('good');
  const alt = book.filter((b) => b.san !== hit.san).map((b) => de(b.san));
  setStatus('good', `✓ ${de(hit.san)} ist richtig.${alt.length ? ` (Auch möglich: ${alt.join(', ')})` : ''}`);
  syncBoard([from, to]);
  renderMoveList();
  renderTarget(false);
  showComment();
  if (!checkEnd()) botMove();
}

function checkEnd() {
  if (ply < target.moves.length) return false;
  finished = true;
  const s = st(settings.side, target.id);
  s.done++;
  if (lineErrors === 0) s.clean++;
  saveStats();
  syncBoard(lastMoveOf());
  renderTarget(true);
  renderProgress();
  setStatus('done', lineErrors === 0
    ? `🏆 Linie fehlerfrei abgeschlossen: ${target.name}`
    : `Linie abgeschlossen (${lineErrors} Fehler): ${target.name}`);
  if (settings.autoNext) setTimeout(() => mode === 'train' && finished && startLine(), 1800);
  return true;
}

function hint() {
  if (mode !== 'train' || finished || busy) return;
  const turn = chess.turn() === 'w' ? 'white' : 'black';
  if (turn !== settings.side) return;
  const book = bookMoves(posKey(chess.fen()), ply);
  if (!book.length) return;
  const preferred = book.find((b) => b.lines.includes(target)) || book[0];
  hintLevel++;
  if (hintLevel === 1) {
    ground.setAutoShapes([{ orig: preferred.from, brush: 'yellow' }]);
    setStatus('neutral', 'Hinweis: Die markierte Figur ziehen.');
  } else {
    ground.setAutoShapes(book.map((b) => ({ orig: b.from, dest: b.to, brush: b === preferred ? 'green' : 'blue' })));
    setStatus('neutral', `Lösung: ${book.map((b) => de(b.san)).join(' oder ')}`);
    if (hintLevel === 2) { lineErrors++; }
  }
}

function takeback() {
  if (mode !== 'train' || busy) return;
  // bis zum letzten eigenen Zug zurück
  const userColor = settings.side[0];
  let undone = 0;
  while (chess.history().length) {
    chess.undo(); ply--; undone++;
    if (chess.turn() === userColor) break;
  }
  if (!undone) return;
  finished = false;
  ground.setAutoShapes([]);
  syncBoard(lastMoveOf());
  renderMoveList();
  renderTarget(false);
  showComment();
  setStatus('neutral', 'Zug zurückgenommen.');
}

function lastMoveOf() {
  const h = chess.history({ verbose: true });
  const l = h[h.length - 1];
  return l ? [l.from, l.to] : undefined;
}

// ---------- Lernmodus ----------
let learnOrientation = 'white';
function openLearn(id) {
  learnLine = lineById[id];
  learnPly = 0;
  learnOrientation = settings.side;
  renderLearn();
}
function learnGoto(p) {
  if (!learnLine) return;
  learnPly = Math.max(0, Math.min(learnLine.moves.length, p));
  renderLearn();
}
function renderLearn() {
  chess = new Chess();
  for (let i = 0; i < learnPly; i++) chess.move(learnLine.moves[i].san);
  const lm = learnPly ? [learnLine.moves[learnPly - 1].from, learnLine.moves[learnPly - 1].to] : undefined;
  ground.set({
    fen: chess.fen(), orientation: learnOrientation, lastMove: lm, check: chess.inCheck(),
    turnColor: chess.turn() === 'w' ? 'white' : 'black', movable: { color: undefined, dests: new Map() },
  });
  const next = learnLine.moves[learnPly];
  ground.setAutoShapes(next ? [{ orig: next.from, dest: next.to, brush: 'paleGreen' }] : []);
  $('#learnTitle').textContent = learnLine.name;
  const ml = $('#learnMoves');
  ml.innerHTML = '';
  learnLine.moves.forEach((m, i) => {
    if (i % 2 === 0) ml.insertAdjacentHTML('beforeend', `<span class="no">${i / 2 + 1}.</span>`);
    const b = document.createElement('button');
    b.className = 'mv' + (i === learnPly - 1 ? ' cur' : '') + (COMMENTS[m.after] ? ' has-c' : '');
    b.textContent = de(m.san);
    b.onclick = () => learnGoto(i + 1);
    ml.appendChild(b);
  });
  const c = learnPly ? COMMENTS[learnLine.moves[learnPly - 1].after] : 'Startstellung. Klicke ▶ oder nutze die Pfeiltasten.';
  $('#learnComment').textContent = c || '—';
  // Abzweigungen aus dieser Stellung
  const key = posKey(chess.fen());
  const book = bookMoves(key, learnPly);
  $('#learnBranches').innerHTML = book.length
    ? book.map((b) => `<div class="branch"><b>${de(b.san)}</b> → ${b.lines.map((l) => `<a href="#" data-line="${l.id}" data-ply="${learnPly + 1}">${l.name}</a>`).join(', ')}</div>`).join('')
    : '<i>Ende der Linie.</i>';
  $('#learnBranches').querySelectorAll('a').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    learnLine = lineById[a.dataset.line];
    learnGoto(+a.dataset.ply);
    renderLineList();
  });
  renderLineList();
}
function onLearnMove(from, to) { /* Lernmodus: Brett nicht bespielbar */ }

// ---------- Rendering ----------
const moveNo = (p) => (p % 2 === 0 ? `${p / 2 + 1}.` : `${(p - 1) / 2 + 1}…`);

function renderMoveList() {
  const h = chess.history();
  let html = '';
  h.forEach((san, i) => {
    if (i % 2 === 0) html += `<span class="no">${i / 2 + 1}.</span>`;
    html += `<span class="mv${i === h.length - 1 ? ' cur' : ''}">${de(san)}</span>`;
  });
  $('#moves').innerHTML = html || '<i>Noch keine Züge.</i>';
  $('#moves').scrollTop = 1e6;
}

function renderTarget(reveal) {
  const el = $('#target');
  if (!target) { el.textContent = ''; return; }
  // Variante wird erst nach Abschluss verraten (Gruppe schon vorher)
  const key = posKey(chess.fen());
  const cands = consistent(key, ply, LINES);
  const groups = [...new Set(cands.map((l) => groupName[l.group]))];
  el.innerHTML = reveal
    ? `<b>${target.name}</b><br><small>${groupName[target.group]}</small>`
    : `<small>Mögliche Varianten: ${groups.join(' · ') || '—'}</small>`;
}

function showComment() {
  setComment(COMMENTS[posKey(chess.fen())] || '');
}
function setComment(t) {
  $('#comment').textContent = t || '';
  $('#comment').classList.toggle('empty', !t);
}
function setStatus(kind, text) {
  const el = $('#status');
  el.className = 'status ' + kind;
  el.textContent = text;
}
function flash(kind) {
  const b = $('#boardWrap');
  b.classList.remove('flash-good', 'flash-bad');
  void b.offsetWidth;
  b.classList.add('flash-' + kind);
}

function renderGroups() {
  $('#groups').innerHTML = GROUPS.map((g) => `
    <label class="grp"><input type="checkbox" value="${g.id}" ${settings.groups.includes(g.id) ? 'checked' : ''}>
    <span>${g.name}</span></label>`).join('');
  $('#groups').querySelectorAll('input').forEach((i) => i.onchange = () => {
    settings.groups = [...$('#groups').querySelectorAll('input:checked')].map((x) => x.value);
    saveSettings();
  });
}

function renderProgress() {
  const side = settings.side;
  const rows = GROUPS.map((g) => {
    const ls = LINES.filter((l) => l.group === g.id);
    const clean = ls.filter((l) => st(side, l.id).clean > 0).length;
    const pct = Math.round((clean / ls.length) * 100);
    return `<div class="prog"><span>${g.name}</span><div class="bar"><i style="width:${pct}%"></i></div><em>${clean}/${ls.length}</em></div>`;
  }).join('');
  const total = LINES.filter((l) => st(side, l.id).clean > 0).length;
  $('#progress').innerHTML = `<div class="prog-head">Fehlerfrei gemeistert als ${side === 'white' ? 'Weiß' : 'Schwarz'}: <b>${total}/${LINES.length}</b></div>` + rows;
}

function renderLineList() {
  const side = settings.side;
  $('#lineList').innerHTML = GROUPS.map((g) => `
    <div class="ll-group">${g.name}</div>
    ${LINES.filter((l) => l.group === g.id).map((l) => {
      const s = st(side, l.id);
      return `<button class="ll${learnLine === l ? ' active' : ''}" data-id="${l.id}">
        <span>${l.name}</span><em>${s.clean ? '✓' : ''}</em></button>`;
    }).join('')}`).join('');
  $('#lineList').querySelectorAll('.ll').forEach((b) => b.onclick = () => openLearn(b.dataset.id));
}

function setMode(m) {
  mode = m;
  document.body.dataset.mode = m;
  $('#tabTrain').classList.toggle('active', m === 'train');
  $('#tabLearn').classList.toggle('active', m === 'learn');
  gen++; busy = false;
  ground.setAutoShapes([]);
  if (m === 'learn') openLearn((learnLine || target || LINES[0]).id);
  else startLine();
}

function setSide(side) {
  settings.side = side;
  saveSettings();
  $('#sideW').classList.toggle('active', side === 'white');
  $('#sideB').classList.toggle('active', side === 'black');
  renderProgress();
  if (!ground) return;
  if (mode === 'train') startLine(); else { learnOrientation = side; renderLearn(); }
}

// ---------- Init ----------
function init() {
  initBoard();
  $('#ideas').innerHTML = IDEAS.map((i) => `<li>${i}</li>`).join('');
  renderGroups();
  renderProgress();
  $('#sideW').onclick = () => setSide('white');
  $('#sideB').onclick = () => setSide('black');
  $('#tabTrain').onclick = () => setMode('train');
  $('#tabLearn').onclick = () => setMode('learn');
  $('#btnNew').onclick = startLine;
  $('#btnHint').onclick = hint;
  $('#btnBack').onclick = takeback;
  $('#autoNext').checked = settings.autoNext;
  $('#autoNext').onchange = (e) => { settings.autoNext = e.target.checked; saveSettings(); };
  $('#btnReset').onclick = () => {
    if (confirm('Gesamten Lernfortschritt löschen?')) { stats = {}; saveStats(); renderProgress(); renderLineList(); }
  };
  $('#lFirst').onclick = () => learnGoto(0);
  $('#lPrev').onclick = () => learnGoto(learnPly - 1);
  $('#lNext').onclick = () => learnGoto(learnPly + 1);
  $('#lLast').onclick = () => learnGoto(1e9);
  $('#lFlip').onclick = () => { learnOrientation = learnOrientation === 'white' ? 'black' : 'white'; renderLearn(); };
  $('#lTrain').onclick = () => {
    const l = learnLine;
    setMode('train');
    // genau diese Linie trainieren
    gen++; chess = new Chess(); ply = 0; lineErrors = 0; hintLevel = 0; finished = false; busy = false; target = l;
    syncBoard(); renderMoveList(); renderTarget(false); setComment('');
    setStatus('neutral', `Trainiere: ${l.name}`);
    if (settings.side === 'black') botMove();
  };
  document.addEventListener('keydown', (e) => {
    if (mode === 'learn') {
      if (e.key === 'ArrowRight') learnGoto(learnPly + 1);
      if (e.key === 'ArrowLeft') learnGoto(learnPly - 1);
      if (e.key === 'Home') learnGoto(0);
      if (e.key === 'End') learnGoto(1e9);
    } else {
      if (e.key === 'h') hint();
      if (e.key === 'n' || (e.key === 'Enter' && finished)) startLine();
      if (e.key === 'ArrowLeft') takeback();
    }
  });
  $('#sideW').classList.toggle('active', settings.side === 'white');
  $('#sideB').classList.toggle('active', settings.side === 'black');
  setMode('train');
}

init();
