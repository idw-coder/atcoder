import { readFileSync } from 'fs';

const input = readFileSync('/dev/stdin', 'utf8');
const lines = input.trim().split('\n');

/** tags: basics */

const [H, W] = lines[0].split(' ').map(Number);
const dir = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

function main(): void {
  const result = Array.from({ length: H }, () => new Array(W).fill(0));
  for (let row = 0; row < H; row++) {
    for (let col = 0; col < W; col++) {
      let count = 0;
      for (const d of dir) {
        if (
          0 <= row + d[0] &&
          row + d[0] < H &&
          0 <= col + d[1] &&
          col + d[1] < W
        )
          count++;
      }
      result[row][col] = count;
    }
  }
  console.log(result.map((row) => row.join(' ')).join('\n'));
}

main();
