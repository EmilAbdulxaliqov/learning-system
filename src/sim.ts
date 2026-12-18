import { run, settings } from './engines';
export type Params = Record<string, number>;
export type Frame = {
  event: string;
  why: string;
  rows: string[][];
  line?: number;
  a?: number[];
  b?: number[];
  temporary?: number[];
  separate?: boolean;
  capacity?: string;
  output?: string;
  tree?: number;
  depth?: number;
};
export type Control = [string, string, string[] | number, number?, number?];
export const controls: Record<string, Control[]> = {
  ...settings,
  A1: [
    ['limit', 'Tutumu 2 ilə məhdudlaşdır', 1],
    ['mutate', 'Əvvəl b[0] = 7 yaz', 1],
    ['copy', 'copy ilə ayır', 1],
  ],
};
export const initial: Params = {
  limit: 0,
  mutate: 0,
  copy: 0,
  cap: 1,
  scenario: 0,
  jobs: 8,
  duration: 2,
  workers: 3,
  queue: 2,
  db: 2,
  cancel: 0,
  n: 4,
  key: 25,
  visible: 0,
  delay: 2,
  read: 1,
  dns: 0,
  reuse: 0,
  latency: 35,
  timeout: 500,
  requests: 100,
};
export function sliceCode(code: string, p: Params) {
  return code.replace(
    'b := a[:2]',
    (p.limit ? 'b := a[:2:2]' : 'b := a[:2]') +
      (p.copy ? '\n    c := make([]int, len(b))\n    copy(c, b)\n    b = c' : '') +
      (p.mutate ? '\n    b[0] = 7' : ''),
  );
}
export function simulate(id: string, p: Params): Frame[] {
  const frames: Frame[] = [];
  function step(event: string, why: string, rows: string[][], extra: Partial<Frame> = {}) {
    frames.push({ event, why, rows: structuredClone(rows), ...extra });
  }
  if (id === 'A1') {
    const a = [10, 20, 30, 40],
      b = a.slice(0, 2);
    let capacity = p.limit ? '2' : '4',
      separate = false,
      line = 6;
    function snap(event: string, why: string, output = '') {
      step(event, why, [], { line: line++, a: [...a], b: [...b], separate, capacity, output });
    }
    step('a yaradılır', 'Dörd xana ayrıldı. İndekslər sıfırdan başlayır.', [], { a: [...a], line: line++ });
    snap(
      'b yaradılır',
      p.limit
        ? 'Üçüncü indeks tutumu məhdudlaşdırdı. Massiv hələ ortaqdır.'
        : 'b ilk iki elementi görür. Başlanğıc nöqtəsi a ilə eynidir.',
    );
    if (p.copy) {
      snap('c := make([]int, len(b))', 'c ayrıca iki sıfır üçün yer ayırır.');
      frames.at(-1)!.temporary = [0, 0];
      snap('copy(c, b)', '2 element c-yə köçürüldü. b hələ a ilə ortaqdır.');
      frames.at(-1)!.temporary = [...b];
      separate = true;
      capacity = '2';
      snap('b = c', 'İndi b ayrıca massivə baxır.');
    }
    if (p.mutate) {
      b[0] = 7;
      if (!separate) a[0] = 7;
      snap(
        'b[0] = 7',
        separate ? 'Yalnız nüsxə dəyişdi.' : 'Hər ikisinin ilk xanası dəyişdi. Slicing köçürmə etmir.',
      );
    }
    if (capacity === '2') {
      separate = true;
      capacity = '≥3';
    } else a[2] = 99;
    b.push(99);
    snap(
      'append(b, 99)',
      separate
        ? 'İki xana kifayət etmədi. Yeni massiv ayrıldı. Dəqiq artım əmsalına zəmanət yoxdur.'
        : 'len 2, cap 4 idi. 99 ortaq massivin üçüncü xanasında 30-u əvəz etdi.',
    );
    const first = '[' + a.join(' ') + ']';
    snap('fmt.Println(a)', 'a öz dörd xanasını oxuyur.', first);
    snap('fmt.Println(b)', 'b artıq üç element görür.', first + '\n[' + b.join(' ') + ']');
  }
  if (id !== 'A1') run(id, p, step);
  return frames;
}
