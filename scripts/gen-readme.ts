/**
 * src/contests/<contest>/<task>/main.ts の `/** tags: ... *\/` 行を読み、
 * README.md の <!-- tags:start --> と <!-- tags:end --> の間をタグ別の問題一覧で置き換える。
 *
 * 実行: npm run readme
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const CONTESTS_DIR = join(ROOT, 'src', 'contests');
const README = join(ROOT, 'README.md');

const START = '<!-- tags:start -->';
const END = '<!-- tags:end -->';

/** タグ名と見出しの対応。ここに並べた順で README に出力する */
const TAG_LABELS: Record<string, string> = {
  basics: '全探索など',
  sorting: 'ソート',
  binary_search: '二分探索',
  two_pointers: '尺取り法',
  prefix_sum: '累積和',
  greedy: '貪欲法',
  dp: '動的計画法',
  bit_search: 'bit全探索・bitDP',
  graph: 'グラフ',
  bfs_dfs: 'BFS・DFS',
  shortest_path: '最短経路',
  mst: '最小全域木',
  union_find: 'Union-Find',
  segment_tree: 'セグメント木',
  math: '整数論・組合せ・mod',
  string: '文字列',
  permutation: '順列全探索',
  misc: 'その他',
};

const UNTAGGED = '未分類';

type Problem = { contest: string; task: string; path: string };

const TAG_LINE = /\/\*\*\s*tags:(.*?)\*\//;

function listDirs(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
}

function compareProblems(a: Problem, b: Problem): number {
  return (
    a.contest.localeCompare(b.contest, 'en', { numeric: true }) ||
    a.task.localeCompare(b.task, 'en', { numeric: true })
  );
}

function collect(): Map<string, Problem[]> {
  const byTag = new Map<string, Problem[]>();
  if (!existsSync(CONTESTS_DIR)) return byTag;

  for (const contest of listDirs(CONTESTS_DIR)) {
    for (const task of listDirs(join(CONTESTS_DIR, contest))) {
      const file = join(CONTESTS_DIR, contest, task, 'main.ts');
      if (!existsSync(file)) continue;

      const match = readFileSync(file, 'utf8').match(TAG_LINE);
      const tags = (match?.[1] ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t !== '');
      if (tags.length === 0) tags.push(UNTAGGED);

      const problem = {
        contest,
        task,
        path: `src/contests/${contest}/${task}/main.ts`,
      };
      for (const tag of tags) {
        if (!byTag.has(tag)) byTag.set(tag, []);
        byTag.get(tag)!.push(problem);
      }
    }
  }
  return byTag;
}

function render(byTag: Map<string, Problem[]>): string {
  const known = Object.keys(TAG_LABELS).filter((t) => byTag.has(t));
  const unknown = [...byTag.keys()]
    .filter((t) => !(t in TAG_LABELS) && t !== UNTAGGED)
    .sort();
  for (const t of unknown) {
    console.warn(`warning: TAG_LABELS にないタグ "${t}" はタグ名のまま出力します`);
  }
  const order = [...known, ...unknown];
  if (byTag.has(UNTAGGED)) order.push(UNTAGGED);

  // 1タグ1段落。タグ名の後ろで改行し、次の行に問題を並べる。
  // 同じコンテストの問題はまとめ、コンテストどうしは ", " で区切る
  // 例: **ソート**<br>
  //     abc474 [C](...), abc478 [C](...)
  const paragraphs = order.map((tag) => {
    const heading = TAG_LABELS[tag] ?? tag;
    const byContest = new Map<string, Problem[]>();
    for (const p of byTag.get(tag)!.sort(compareProblems)) {
      if (!byContest.has(p.contest)) byContest.set(p.contest, []);
      byContest.get(p.contest)!.push(p);
    }
    const contests = [...byContest].map(([contest, problems]) => {
      const links = problems.map((p) => `[${p.task.toUpperCase()}](${p.path})`);
      return `${contest} ${links.join(' ')}`;
    });
    return `**${heading}**<br>\n${contests.join(', ')}`;
  });
  return paragraphs.join('\n\n');
}

function main(): void {
  const readme = readFileSync(README, 'utf8');
  const start = readme.indexOf(START);
  const end = readme.indexOf(END);
  if (start === -1 || end === -1 || end < start) {
    console.error(`error: README.md に ${START} と ${END} の行を追加してください`);
    process.exit(1);
  }

  const body = render(collect());
  const next =
    readme.slice(0, start + START.length) +
    '\n\n' +
    body +
    (body === '' ? '' : '\n\n') +
    readme.slice(end);

  if (next === readme) {
    console.log('README.md is up to date');
    return;
  }
  writeFileSync(README, next);
  console.log('README.md updated');
}

main();
