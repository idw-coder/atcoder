import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** tags: basics */

const S = lines[0];

function main(): void {
  const t = new Set<string>();
  for (const s of S) {
    t.add(s);
  }
  console.log([...t].join(''));
}

main();
