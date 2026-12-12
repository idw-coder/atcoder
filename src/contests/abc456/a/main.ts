import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

const X = Number(lines[0])
function main(): void {
  if (3 <= X && X <= 18) console.log('Yes')
  else console.log('No')
}

main();
