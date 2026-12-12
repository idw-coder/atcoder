import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc458/tasks/abc458_a */
/** tags: basics */

const S = lines[0];
const N = Number(lines[1]);

console.log(S.slice(N, S.length - N));
