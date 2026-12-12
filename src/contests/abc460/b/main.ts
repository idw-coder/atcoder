import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc460/tasks/abc460_b */
/** tags: basics */

const T = Number(lines[0]);
const C = Array.from({ length: T }, (_, i) => {
  const c = lines[i + 1].split(' ').map(BigInt);
  return {
    X1: c[0],
    Y1: c[1],
    R1: c[2],
    X2: c[3],
    Y2: c[4],
    R2: c[5],
  };
});

const result: string[] = [];
for (const c of C) {
  const diffX = c.X1 - c.X2;
  const diffY = c.Y1 - c.Y2;
  const diffR = c.R1 - c.R2;
  const sumR = c.R1 + c.R2;

  result.push(
    diffR * diffR <= diffX * diffX + diffY * diffY &&
      diffX * diffX + diffY * diffY <= sumR * sumR
      ? 'Yes'
      : 'No',
  );
}
console.log(result.join('\n'));
