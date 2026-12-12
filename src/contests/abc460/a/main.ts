import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc460/tasks/abc460_a */
/** tags: basics */

let [N, M] = lines[0].split(' ').map(Number);

let count = 0;
while (M !== 0) {
  M = N % M;
  count++;
}
console.log(count);
