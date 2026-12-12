import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc462/tasks/abc462_b */
/** tags: basics */

const N = Number(lines[0]);
const A = Array.from({ length: N }, (_, i) =>
  lines[i + 1].split(' ').map(Number),
);

const result: number[][] = Array.from({ length: N }, () => []);
for (let row = 0; row < N; row++) {
  for (let col = 1; col <= A[row][0]; col++) {
    const to = A[row][col];
    result[to - 1].push(row + 1);
  }
}
console.log(result.map((col) => [col.length, ...col].join(' ')).join('\n'));
