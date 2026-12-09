import { Chess } from 'chess.js';
import { LINES } from './lines.js';

export const posKey = (fen) => fen.split(' ').slice(0, 4).join(' ');

// PGN-artigen Text in [{san, comment}] zerlegen
export function parsePgn(text) {
  const out = [];
  const re = /\{([^}]*)\}|(\d+\.(\.\.)?)|([^\s{}]+)/g;
  let m;
  while ((m = re.exec(text))) {
    if (m[1] !== undefined) {
      if (out.length) out[out.length - 1].comment = m[1].trim().replace(/\s+/g, ' ');
    } else if (m[4]) {
      let tok = m[4].replace(/^\d+\.(\.\.)?/, '');
      if (tok) out.push({ san: tok });
    }
  }
  return out;
}

// Linien aufbereiten: pro Halbzug SAN, FEN (vorher) – für Zugumstellungs-Erkennung
export function buildRepertoire(lines = LINES) {
  const comments = {}; // posKey -> Kommentar
  const built = lines.map((l) => {
    const chess = new Chess();
    const toks = parsePgn(l.pgn);
    const moves = [];
    for (const t of toks) {
      const before = posKey(chess.fen());
      let mv;
      try { mv = chess.move(t.san); } catch (e) { throw new Error(`Illegal ${t.san} in ${l.id}`); }
      const after = posKey(chess.fen());
      moves.push({ san: mv.san, from: mv.from, to: mv.to, before, after });
      if (t.comment) comments[after] = t.comment;
    }
    return { ...l, moves };
  });
  return { lines: built, comments };
}
