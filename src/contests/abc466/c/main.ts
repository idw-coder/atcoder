import { createInterface } from 'readline';

const readlineInterface = createInterface({ input: process.stdin });
const iterator = readlineInterface[Symbol.asyncIterator]();

const readLine = async (): Promise<string> =>
  (await iterator.next()).value ?? '';

const ask = async (i: number, j: number): Promise<boolean> => {
  console.log(`? ${i} ${j}`);
  return (await readLine()) === 'Yes';
};

const main = async () => {
  const N = Number(await readLine());

  // 尺取り法
  let j = 1;
  let X = 0;
  for (let i = 1; i < N; i++) {
    j = Math.max(j, i);
    while (j < N && (await ask(i, j + 1))) {
      j++;
    }
    X += j - i;
  }

  console.log(`! ${X}`);
  readlineInterface.close();
};

void main();

/** https://atcoder.jp/contests/abc466/tasks/abc466_c */
/** tags: two_pointers */
