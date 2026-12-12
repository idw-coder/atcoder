import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

const A = Array.from({ length: 3 }, (_, i) => lines[i].split(' ').map(Number));
function main(): void {
  let count = 0;
  for (const a0 of A[0]) {
    for (const a1 of A[1]) {
      for (const a2 of A[2]) {
        const sorted = [a0, a1, a2].sort((a, b) => a - b);
        if (sorted[0] === 4 && sorted[1] === 5 && sorted[2] === 6) count++;
      }
    }
  }
  console.log(count / 216);
}

main();
