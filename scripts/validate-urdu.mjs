#!/usr/bin/env node
// Fails if Urdu copy uses Hindi vocabulary, Devanagari, or stiff official phrasing.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BANNED = [
  // Hindi vocabulary in Urdu script
  'وشیش', 'سمے', 'انوبھو', 'سمپرک', 'دھنیواد', 'سویدھا', 'پرینکا',
  // Stiff officialese
  'برائے مہربانی', 'بذریعہ', 'مذکورہ', 'ہٰذا', 'رابطہ فرمائیں',
];
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  statSync(p).isDirectory() ? walk(p) : /\.(tsx?|mjs)$/.test(f) && files.push(p);
});
walk('src');
let bad = 0;
for (const f of files) {
  const s = readFileSync(f, 'utf8');
  if (/[\u0900-\u097F]/.test(s)) { console.error(`✗ Devanagari in ${f}`); bad++; }
  for (const w of BANNED) if (s.includes(w)) { console.error(`✗ "${w}" in ${f}`); bad++; }
}
if (bad) process.exit(1);
console.log(`✓ Urdu copy clean (${files.length} files)`);
