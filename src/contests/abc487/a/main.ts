import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc487/tasks/abc487_a */
/** tags: basics */

const [A, B] = lines[0].split(' ').map(Number);

console.log(A * 2.54 > B ? 'A' : 'B');
