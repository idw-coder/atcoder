import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** tags: math */

const S = lines[0];

function main(): void {
  let count = 0;
  for (let i = 0; i < S.length; i++) {
    if (S[i] !== 'C') continue;
    count += Math.min(i, S.length - 1 - i) + 1;
  }
  console.log(count);
}

main();
