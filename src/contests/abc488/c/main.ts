import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** tags: two_pointers*/

const [N, S] = [Number(lines[0]), lines[1].split('')];

function main(): void {
  const w = S.filter((s) => s === '1').length;
  let count0 = S.slice(0, w).filter((s) => s === '0').length;
  let min = count0;
  for (let i = 1; i <= N - w; i++) {
    if (S[i - 1] === '0') count0--;
    if (S[i + w - 1] === '0') count0++;
    min = Math.min(min, count0);
  }
  console.log(min);
}

main();
