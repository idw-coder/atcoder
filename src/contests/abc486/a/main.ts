import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc486/tasks/abc468_a */
/** tags: basics */

const N = lines[0];
const S = lines[1].split('');

const result: string[] = [];
for (const s of S) {
  if (s === 'A') result.push('Alpha');
  else if (s === 'B') result.push('Bravo');
  else result.push('Charlie');
}
console.log(result.join(' '));
