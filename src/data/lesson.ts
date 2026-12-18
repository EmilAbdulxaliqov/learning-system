import { ids, group } from './catalog';
export function lesson(id: string, raw: string) {
  const [info, code, solution] = raw.trim().split('\n@@\n');
  const [title, pre, intro, deep, path, demo, bug, task, oral, english, ...quiz] = info.split('\n');
  const questions = quiz.map((line, n) => {
    const [ask, ...pairs] = line.split('|');
    const choices = pairs
      .filter((_, i) => i % 2 === 0)
      .map((label, i) => ({ label, why: pairs[i * 2 + 1], right: i === 0 }));
    const offset = (ids.indexOf(id) + n + 1) % choices.length;
    return { id: id + '-' + (n + 1), ask, choices: [...choices.slice(offset), ...choices.slice(0, offset)] };
  });
  const [sequence, ...steps] = path.split('|');
  const [need, goal] = pre.split('|'),
    [input, result, explain] = demo.split('|'),
    [bad, symptom, diagnose, fix, regression] = bug.split('|'),
    [exercise, limits, hint1, hint2] = task.split('|'),
    [interview, short, follow, criterion] = oral.split('|'),
    [en, az] = english.split('|');
  return {
    id,
    title,
    need,
    goal,
    intro,
    deep,
    nodes: sequence.split('>'),
    steps: steps.length ? steps : [intro, explain, deep, result],
    input,
    result,
    explain,
    bad,
    symptom,
    diagnose,
    fix,
    regression,
    exercise,
    limits,
    hint1,
    hint2,
    interview,
    short,
    follow,
    criterion,
    en,
    az,
    questions,
    code,
    solution,
  };
}
export type Lesson = ReturnType<typeof lesson>;
export type Question = Lesson['questions'][number];
export const getLesson = async (id: string): Promise<Lesson> => {
  if (!ids.includes(id)) throw Error('Dərs tapılmadı');
  return (await import(`../content/${id}.ts`)).default;
};
const books = [
  'Learning Go · Jon Bodner, 2-ci nəşr',
  'Concurrency in Go · Katherine Cox-Buday, 1-ci nəşr',
  'PostgreSQL · cari sənədlər',
  'Operating Systems: Three Easy Pieces · onlayn nəşr',
  'Designing Data-Intensive Applications · Martin Kleppmann və Chris Riccomini, 2-ci nəşr',
  'Educative · System Design',
  'Educative · Data Structures & Algorithms',
  '100 Go Mistakes and How to Avoid Them · Teiva Harsanyi, 1-ci nəşr',
];
const refs = [
  'go.dev/ref/spec',
  'go.dev/ref/mem',
  'www.postgresql.org/docs/current/',
  'pages.cs.wisc.edu/~remzi/OSTEP/',
  'dataintensive.net/',
  'sre.google/sre-book/table-of-contents/',
  'opendatastructures.org/',
  'pkg.go.dev/',
];
const extra: Record<string, string> = {
  A1: 'go.dev/blog/slices-intro',
  A4: 'pkg.go.dev/errors',
  A6: 'go.dev/doc/diagnostics',
  B3: 'go.dev/doc/articles/race_detector',
  B4: 'pkg.go.dev/context',
  B5: 'go.dev/blog/pipelines',
  C3: 'www.postgresql.org/docs/current/indexes-index-only-scans.html',
  C4: 'www.postgresql.org/docs/current/mvcc.html',
  C5: 'www.postgresql.org/docs/current/transaction-iso.html',
  C6: 'www.postgresql.org/docs/current/using-explain.html',
  D1: 'www.rfc-editor.org/rfc/rfc9293',
  D2: 'www.rfc-editor.org/rfc/rfc9114',
  D3: 'www.rfc-editor.org/rfc/rfc9110',
  E6: 'raft.github.io/',
  F2: 'redis.io/docs/latest/',
  H1: 'pkg.go.dev/net/http',
  H2: 'go.dev/doc/database/',
  H3: 'pkg.go.dev/testing',
  H6: 'docs.docker.com/compose/',
};
export function sources(id: string) {
  const i = group(id);
  return {
    book: books[i],
    urls: [
      ...new Set([
        refs[i],
        extra[id] ??
          [
            '100go.co/',
            'pkg.go.dev/sync',
            refs[2],
            'www.educative.io/',
            refs[4],
            'www.educative.io/',
            'www.educative.io/',
            '100go.co/',
          ][i],
      ]),
    ],
  };
}

export async function verifyAttempts(entries: import('../store').Attempt[]) {
  const lessons = new Map<string, Lesson>();
  await Promise.all(
    [...new Set(entries.map((a) => a.key.replace('diag-', '').slice(0, 2)))].map(async (id) => {
      lessons.set(id, await getLesson(id));
    }),
  );
  for (const a of entries) {
    const key = a.key.replace('diag-', '');
    const question = lessons.get(key.slice(0, 2))?.questions.find((q) => q.id === key);
    if (question?.choices[a.choice]?.right !== a.right) throw Error('Cavab və nəticə uyğun gəlmir.');
  }
}
