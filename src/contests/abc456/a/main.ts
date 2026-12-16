import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

// 6つの面を持つサイコロが 3 個あります。
// どのサイコロも、面には 1,2,3,4,5,6 が書かれています。
// これらのサイコロを同時に振ったとき、出た目の合計が X になることはありますか？
// X は 1 以上 20 以下の整数

const X = Number(lines[0]);
function main(): void {
  if (3 <= X && X <= 18) console.log('Yes');
  else console.log('No');
}

main();
