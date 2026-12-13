import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** tags: graph */

const N = Number(lines[0]);
const P = lines[1].split(' ').map(Number);

// https://atcoder.jp/contests/abc488/tasks/abc488_d

function main(): void {
  // 操作を N 回 * N 人 では TLE
  // ↓
  // 今まで操作を to[i]で更新していき 2 倍ずつ操作回数を増やしてループする
  // 200000 < 2 ** 18

  let to = P.map((p) => p - 1);
  for (let k = 0; k < 18; k++) {
    const to2 = new Array(N);
    for (let i = 0; i < N; i++) {
      to2[i] = to[to[i]];
    }
    to = to2;
  }

  let count = 0;
  const roomCount = new Array(N).fill(0);
  for (const room of to) {
    roomCount[room]++;
  }
  // 同じ部屋に c 人いるとき その c 人から 2 人を選ぶ組は c(c − 1) / 2
  for (let i = 0; i < N; i++) {
    count += (roomCount[i] * (roomCount[i] - 1)) / 2;
  }
  console.log(count);
}

main();
