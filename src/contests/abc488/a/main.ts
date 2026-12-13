import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** tags: basics */

const [S, T, U] = [lines[0], lines[1], lines[2]];

function main(): void {
  if ((S[0] === U[0] || S[1] === U[0]) && (T[0] === U[1] || T[1] === U[1]))
    console.log('Yes');
  else console.log('No');
}

main();
