import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc486/tasks/abc468_b */
/** tags: basics */

const [N, M] = lines[0].split(' ').map(Number);
const A = lines[1].split(' ').map(Number);
const XY = Array.from({ length: M }, (_, i) =>
  lines[i + 2].split(' ').map(Number),
);

for (const [x, y] of XY) {
  A[A.indexOf(x)] = y;
}
console.log(A.sort((a, b) => a - b).join(' '));
