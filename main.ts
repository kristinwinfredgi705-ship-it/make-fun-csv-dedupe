// Writes the judged entry: one short Node program, main.mjs, that
// deduplicates CSV rows (see entry.txt, identical to the text below).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = String.raw`// main.mjs — CSV dedupe: header once unchanged, exact duplicates
// dropped, first occurrence/order kept. One split, one Set pass
// (O(1) whole-line lookup), one join; rows unparsed, CRLF untouched.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
let [input, output] = process.argv.slice(2);
if (!input) { // default: /input/<id>.in -> /output/<id>.out
  const f = readdirSync('/input').find((f) => f.endsWith('.in'));
  input = '/input/' + f;
  output = '/output/' + f.slice(0, -3) + '.out';
}
output ??= input.replace(/\.in$/, '') + '.out';
const lines = readFileSync(input, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // ignore trailing empty line
const seen = new Set(), kept = lines.length ? [lines[0]] : [];
for (let i = 1; i < lines.length; i++) {
  const size = seen.size;
  seen.add(lines[i]); // grows only on a first occurrence
  if (seen.size > size) kept.push(lines[i]);
}
writeFileSync(output, kept.length ? kept.join('\n') + '\n' : '');
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
