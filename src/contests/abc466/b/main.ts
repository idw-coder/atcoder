import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc466/tasks/abc466_b */
/** tags: basics */

const [N, M] = lines[0].split(' ').map(Number);
const CS = Array.from({ length: N }, (_, i) =>
  lines[i + 1].split(' ').map(Number),
);
const max = new Array(M).fill(-1);

for (const [c, s] of CS) {
  max[c - 1] = Math.max(max[c - 1], s);
}

console.log(max.join(' '));
