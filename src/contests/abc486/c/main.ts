import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc486/tasks/abc468_c */
/** tags: basics */

const [N, K] = lines[0].split(' ').map(Number);
const S = lines[1].split('');

let count = 0;
for (const [i, s] of S.entries()) {
  if (s === 'o' && (i - K < 0 || S[i - K] === '.')) count++;
}
console.log(count);
