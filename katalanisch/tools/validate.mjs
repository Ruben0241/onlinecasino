import { buildRepertoire } from '../src/repertoire.js';
const { lines, comments } = buildRepertoire();
for (const l of lines) console.log(l.id.padEnd(12), l.moves.length, l.moves.map(m=>m.san).join(' '));
console.log('comments', Object.keys(comments).length);
