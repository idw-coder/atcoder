import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc487/tasks/abc487_b */
/** tags: basics */

const [A, B] = lines[0].split(' ').map(Number);

if (2 * A <= B) {
  console.log(-1);
} else {
  let x = A;
  let sum = A;
  let count = 1;
  while (x < B) {
    sum /= 2;
    x += sum;
    count++;
  }
  console.log(count);
}
