import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { ids, modules, names, labs, related, search, priority } from '../src/data/catalog';
import { getLesson, sources, verifyAttempts } from '../src/data/lesson';
import { diagnostic, weeks, dailyPlan, agenda, stages, glossary } from '../src/data/plan';
import { initial, controls, simulate, sliceCode, Params } from '../src/sim';
import { fresh, review, plus, today, progress, parseState, mastered } from '../src/store';
assert.equal(modules.length, 8);
assert.equal(names.length, 48);
assert.equal(new Set(ids).size, 48);
assert.deepEqual(
  readdirSync('src/content').sort(),
  ids.map((id) => id + '.ts'),
);
const questions = new Set<string>(),
  texts = new Set<string>();
const ordered = weeks.flatMap((w) => w.list);
for (const id of ids) {
  const l = await getLesson(id);
  assert.equal(l.id, id);
  for (const [k, v] of Object.entries(l))
    assert.ok(typeof v === 'string' ? v.trim() : Array.isArray(v) && v.length, id + ' ' + k);
  assert.equal(l.nodes.length, 4, id);
  assert(l.steps.length === 4 && l.steps.every((step) => step.trim().length > 0));
  assert.equal(l.questions.length, 3);
  for (const q of l.questions) {
    assert.ok(q.ask && q.choices.length >= 2 && q.choices.every((c) => c.label && c.why), q.id);
    assert.equal(q.choices.filter((c) => c.right).length, 1);
    questions.add(q.id);
  }
  texts.add(l.deep);
  assert(related(id).every((i) => ids.includes(i)));
  assert(sources(id).urls.length);
  if (!priority(id)) assert(ordered.includes(id), id);
}
assert.equal(texts.size, 48);
assert.equal(questions.size, 144);
assert.equal(weeks.length, 10);
for (const w of weeks)
  assert(w.extra.length === 2 && [...w.extra, ...w.list].every((id) => ids.includes(id)));
assert(diagnostic.length === 10 && diagnostic.every((id) => ids.includes(id)));
assert(glossary.every((v) => ids.includes(v[3])));
assert.equal(stages.length, 8);
assert(
  stages.every(
    (s) =>
      existsSync('public/project/' + s.file) && ids.includes(s.id) && s.task && s.goal && s.cmd && s.start,
  ),
);
assert.deepEqual(search('kilid'), search('lock'));
assert.deepEqual(search('indeks'), search('index'));
console.log('8 modul · 48 dərs · 144 sual · 48 praktika · 8 mərhələ');
const frames = (id: string, p: Params = {}) => simulate(id, { ...initial, ...p });
const last = (id: string, p: Params = {}) => frames(id, p).at(-1)!;
assert.equal(labs.length, 12);
for (const id of labs) {
  assert(controls[id].length && frames(id).length > 1);
  assert.deepEqual(frames(id), frames(id));
  for (const [key, , domain] of controls[id])
    for (const n of [0, Array.isArray(domain) ? domain.length - 1 : domain])
      assert(frames(id, { [key]: n }).every((x) => x.event && x.why));
}
assert.equal(last('A1').output, '[10 20 99 40]\n[10 20 99]');
assert.equal(last('A1', { limit: 1 }).output, '[10 20 30 40]\n[10 20 99]');
assert.equal(last('A1', { limit: 1, mutate: 1 }).a![0], 7);
assert.equal(last('A1', { copy: 1, mutate: 1 }).a![0], 10);
assert.equal(frames('A1', { limit: 1 })[1].separate, false);
assert(sliceCode((await getLesson('A1')).code, { limit: 1 }).includes('a[:2:2]'));
for (const [cap, n] of [0, 1, 3].entries()) {
  const seq = frames('B2', { cap });
  assert(seq.some((f) => f.rows[0][0].includes('bloklandı')));
  assert(seq.every((f) => f.rows[1].length - 2 <= n));
  assert.equal(seq.at(-1)!.rows[0][2], 'G2 · 0, false');
  assert(last('B2', { cap, scenario: 1 }).event.startsWith('panic'));
}
for (const [scenario, v] of ['1', '2', '2'].entries()) assert.equal(last('B3', { scenario }).output, v);
assert.equal(last('B5', { workers: 2 }).event, last('B5', { workers: 6 }).event);
assert(last('B5', { cancel: 1 }).rows[0][3].includes('8'));
assert.equal(last('C3', { scenario: 1 }).event, 'Page split');
assert.equal(last('C3', { scenario: 2, key: 20, visible: 1 }).event, 'Index-only scan');
assert.equal(last('C5').output, '80');
assert.equal(last('C5', { scenario: 1 }).output, '100');
for (const scenario of [0, 1]) assert.equal(last('F4', { scenario }).output, '1/99/1');
assert.equal(last('F4', { scenario: 2 }).output, '100/0/100');
assert(!JSON.stringify(frames('D1', { scenario: 1 })).includes('TCP'));
assert.equal(last('D1', { timeout: 1 }).output, 'Vaxt bitdi');
assert.equal(frames('E3')[1].output, 'Aysel');
assert.equal(frames('E3', { scenario: 1 })[1].output, 'Lalə');
assert.notEqual(last('E4', { n: 24 }).output, last('E4', { scenario: 1, n: 24 }).output);
for (const [scenario, v] of ['1', '0', '2'].entries()) assert.equal(last('F3', { scenario }).output, v);
for (const [scenario, v] of ['10', '15', '40'].entries()) assert.equal(last('G1', { scenario }).output, v);
assert.equal(last('G1').rows[1][1], 'j yoxlaması 14');
console.log('12 laboratoriya · ssenarilər və sərhəd halları');
const s = fresh();
s.notes.A1 = 'şərh';
s.marked.push('A1');
s.read.push('A1');
assert.equal(progress(s), 0);
for (const key of ['A1-1', 'A1-2']) s.attempts.push({ key, at: s.start, right: true, choice: 0 });
assert(!mastered(s, 'A1'));
s.done.push('A1');
assert.equal(progress(s), 2);
let at = '2026-02-28';
const log = (right: boolean) => s.attempts.push({ at, key: 'B2-1', choice: 0, right });
log(false);
assert.equal(review(s)[0].due, at);
for (const delta of [1, 3, 7, 14]) {
  log(true);
  at = plus(at, delta);
  assert.equal(review(s)[0].due, at);
}
log(false);
assert.equal(review(s)[0].level, 0);
assert.equal(today(new Date('2026-01-01T20:00:00Z')), '2026-01-02');
assert.deepEqual(parseState(JSON.stringify(s)), s);
for (const raw of [
  '{',
  '{}',
  'null',
  JSON.stringify({ ...s, start: '2026-02-31' }),
  JSON.stringify({ ...s, notes: { X: 'y' } }),
])
  assert.throws(() => parseState(raw));
for (const minutes of [30, 60, 90])
  assert(
    agenda({ ...s, minutes })
      .filter((x) => !x.later)
      .reduce((v, a) => v + a.cost, 0) <= minutes,
  );
console.log('Plan, irəliləyiş, təkrar intervalları, JSON və Bakı vaxtı yoxlanıldı.');

const short = fresh();
short.minutes = 30;
short.day = dailyPlan(short);
assert.deepEqual(
  agenda(short)
    .filter((t) => !t.later)
    .map((t) => t.cost),
  [20, 10],
);
short.read.push('A1');
short.attempts = s.attempts.slice(0, 2);
assert.equal(agenda(short).find((t) => t.anchor === 'practice')?.later, true);
const tomorrow = plus(short.start, 1);
assert.equal(agenda(short, tomorrow)[0].cost, 25);
assert.equal(agenda(short, tomorrow)[0].later, false);
assert.deepEqual(parseState(JSON.stringify(short)), short);
assert.throws(() => parseState(JSON.stringify({ ...short, day: { date: short.start, items: ['oops'] } })));

assert.doesNotThrow(() => search('constructor'));
await verifyAttempts([{ key: 'A1-1', choice: 2, at: short.start, right: true }]);
await assert.rejects(verifyAttempts([{ key: 'A1-2', choice: 2, at: short.start, right: true }]));
assert.deepEqual(frames('A1', { copy: 1 })[2].temporary, [0, 0]);
assert.deepEqual(frames('A1', { copy: 1 })[3].temporary, [10, 20]);
