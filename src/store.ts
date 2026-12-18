import { ids } from './data/catalog';
export function today(d = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Baku' }).format(d);
}
export const plus = (d: string, n: number) =>
  new Date(Date.parse(d) + 86400000 * n).toISOString().slice(0, 10);
export const days = (d: string, start: string) => Math.floor((Date.parse(d) - Date.parse(start)) / 86400000);
export type Attempt = { key: string; at: string; choice: number; right: boolean };
export type DayPlan = { date: string; items: string[] };
export interface State {
  day?: DayPlan;
  version: 1;
  last: string;
  dark: boolean;
  motion: boolean;
  start: string;
  minutes: number;
  notes: Record<string, string>;
  marked: string[];
  read: string[];
  done: string[];
  project: number[];
  attempts: Attempt[];
  drafts: Record<string, string>;
  checks: string[];
}
export function fresh(): State {
  return {
    version: 1,
    last: 'A1',
    dark: false,
    motion: false,
    start: today(),
    minutes: 60,
    notes: {},
    marked: [],
    read: [],
    done: [],
    project: [],
    attempts: [],
    drafts: {},
    checks: [],
  };
}
const validDate = (s: string) =>
  typeof s === 'string' && /^20\d\d-\d\d-\d\d$/.test(s) && Number.isFinite(Date.parse(s)) && plus(s, 0) === s;
const record = (v: unknown) =>
  !!v &&
  typeof v === 'object' &&
  !Array.isArray(v) &&
  Object.entries(v).every(([k, t]) => ids.includes(k) && typeof t === 'string');
export function parseState(raw: string): State {
  const x = JSON.parse(raw) as State;
  if (x?.day !== undefined) {
    const day = x.day;
    if (
      !day ||
      !validDate(day.date) ||
      !Array.isArray(day.items) ||
      !day.items.every(
        (item) => typeof item === 'string' && /^[A-H][1-6]:(read|quiz|practice|extra)$/.test(item),
      ) ||
      new Set(day.items).size !== day.items.length
    )
      throw Error('Gündəlik plan yanlışdır.');
  }
  if (
    !x ||
    x.version !== 1 ||
    !ids.includes(x.last) ||
    !validDate(x.start) ||
    typeof x.dark !== 'boolean' ||
    typeof x.motion !== 'boolean' ||
    ![30, 60, 90].includes(x.minutes) ||
    !record(x.notes) ||
    !record(x.drafts) ||
    ![x.marked, x.read, x.done].every((v) => Array.isArray(v) && v.every((id) => ids.includes(id))) ||
    !Array.isArray(x.project) ||
    !x.project.every((i) => Number.isInteger(i) && i >= 0 && i < 8) ||
    !Array.isArray(x.checks) ||
    !x.checks.every((c) => typeof c === 'string' && /^w([1-9]|10)$/.test(c)) ||
    [x.project, x.checks, x.read, x.done, x.marked].some(
      (group) => new Set<string | number>(group).size !== group.length,
    ) ||
    !Array.isArray(x.attempts) ||
    !x.attempts.every(
      (a) =>
        a &&
        typeof a.key === 'string' &&
        /^(?:diag-)?[A-H][1-6]-[1-3]$/.test(a.key) &&
        validDate(a.at) &&
        typeof a.right === 'boolean' &&
        Number.isInteger(a.choice) &&
        a.choice >= 0 &&
        a.choice < 3,
    )
  )
    throw Error('Ehtiyat nüsxəsinin formatı yanlışdır.');
  return x;
}
export const score = (s: State, id: string) =>
  [1, 2, 3].filter((i) => s.attempts.findLast((a) => a.key === id + '-' + i)?.right).length;
export const mastered = (s: State, id: string) => score(s, id) >= 2 && s.done.includes(id);
export function review(s: State) {
  const r = new Map<string, { level: number; due: string }>();
  for (const a of s.attempts) {
    const key = a.key.replace('diag-', '');
    const last = r.get(key);
    if (!a.right) r.set(key, { level: 0, due: a.at });
    else if (last && a.at >= last.due) {
      const level = last.level + 1;
      if (level > 4) r.delete(key);
      else r.set(key, { level, due: plus(a.at, [1, 3, 7, 14][level - 1]) });
    }
  }
  return [...r].map(([key, x]) => ({ key, ...x })).sort((a, b) => a.due.localeCompare(b.due));
}
export const progress = (s: State) =>
  Math.round((ids.filter((id) => mastered(s, id)).length / ids.length) * 100);
