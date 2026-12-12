import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc462/tasks/abc462_a */
/** tags: basics */

console.log(
  lines[0]
    .split('')
    .filter((el) => /[0-9]/.test(el))
    .join(''),
);
