import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** https://atcoder.jp/contests/abc487/tasks/abc487_c */
/** tags: graph */

const N = Number(lines[0]);
const A = Array.from({ length: N }, (_, i) =>
  lines[i + 1].split(' ').map(Number),
);

const queue: number[][] = [[0, 0]];
const dist = Array.from({ length: N }, () => new Array(N).fill(-1));
dist[0][0] = 0;
const directions = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];
let head = 0;
while (head < queue.length) {
  const [row, col] = queue[head];
  head++;
  for (const [dRow, dCol] of directions) {
    const nextRow = row + dRow;
    const nextCol = col + dCol;
    if (
      nextRow < 0 ||
      N <= nextRow ||
      nextCol < 0 ||
      N <= nextCol ||
      dist[nextRow][nextCol] !== -1
    ) {
      continue;
    }
    const order = dist[row][col] + 2;
    if (order % 2 === 0 && A[row][col] <= A[nextRow][nextCol]) continue;
    if (order % 2 === 1 && A[row][col] >= A[nextRow][nextCol]) continue;
    dist[nextRow][nextCol] = dist[row][col] + 1;
    queue.push([nextRow, nextCol]);
  }
}
const goal = dist[N - 1][N - 1];
console.log(goal === -1 ? -1 : goal + 1);
