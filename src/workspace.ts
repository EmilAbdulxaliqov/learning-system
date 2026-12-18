import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  OnDestroy,
  ChangeDetectorRef,
  inject,
} from '@angular/core';
import { CodeBox } from './code';
import { Icons } from './icons';
import { modules, names, ids, priority, group, name, subjects, labs, search } from './data/catalog';
import { getLesson, Lesson, Question } from './data/lesson';
import { agenda, weekIndex, weeks, stages, glossary, diagnostic } from './data/plan';
import { State, mastered, plus, today, review, score } from './store';

@Component({ selector: 'study-pages', templateUrl: 'workspace.html', imports: [Icons, CodeBox] })
export class StudyPages implements OnChanges, OnDestroy {
  @Input({ required: true }) s!: State;
  @Input({ required: true }) page = '';
  @Input() part = '';
  @Output() changed = new EventEmitter<void>();
  @Output() settings = new EventEmitter<void>();
  private cd = inject(ChangeDetectorRef);
  modules = modules;
  names = names;
  name = name;
  priority = priority;
  ids = ids;
  labs = labs;
  subjects = subjects;
  plan = weeks;
  project = stages;
  plus = plus;
  mastered = mastered;
  score = score;
  agenda = agenda;
  review = review;
  term = '';
  module = -1;
  level = -1;
  duration = 120;
  timeLeft = 0;
  timer?: number;
  oral?: Lesson;
  revealed = false;
  round = 0;
  contexts: Record<string, Lesson> = {};
  questions: Question[] = [];
  chosen: Record<string, number> = {};
  index = 0;
  busy = false;
  error = '';
  seq = 0;
  stage = 0;
  solution = '';
  filter = 'all';
  get dayHasLater() {
    return this.day.some((t) => t.later);
  }
  get nextStage() {
    return Math.max(
      0,
      this.project.findIndex((_, i) => !this.s.project.includes(i)),
    );
  }
  get now() {
    return today();
  }
  get week() {
    return weekIndex(this.s.start);
  }
  get day() {
    return agenda(this.s);
  }
  get due() {
    return review(this.s).filter((v) => v.due <= this.now);
  }
  get terms() {
    return glossary.filter((t) =>
      t.join(' ').toLocaleLowerCase('az').includes(this.term.trim().toLocaleLowerCase('az')),
    );
  }
  get matching() {
    return search(this.term).filter(
      (id) =>
        (this.module === -1 || this.module === group(id)) &&
        (this.filter === 'all' ||
          (this.filter === 'marked' && this.s.marked.includes(id)) ||
          (this.filter === 'notes' && this.s.notes[id]) ||
          (this.filter === 'done' && mastered(this.s, id))),
    );
  }
  get pool() {
    return ids.filter(
      (id) =>
        (this.module === -1 || this.module === group(id)) &&
        (this.level === -1 || priority(id) === this.level),
    );
  }
  get q() {
    return this.questions[this.index];
  }
  get mistakes() {
    return this.questions.filter((q) => !q.choices[this.chosen[q.id]]?.right);
  }
  ngOnChanges() {
    this.stop();
    this.term = '';
    this.filter = 'all';
    this.module = this.page === 'topics' && this.part ? 'ABCDEFGH'.indexOf(this.part) : -1;
    this.level = -1;
    this.duration = 120;
    this.round = 0;
    this.oral = undefined;
    this.error = '';
    this.busy = false;
    this.seq++;
    if (this.page === 'project')
      this.showStage(
        this.s.project.length < 8 ? this.project.findIndex((_, i) => !this.s.project.includes(i)) : 0,
      );
    if (this.page === 'diagnostic' || this.page === 'review') this.prepare();
  }
  ngOnDestroy() {
    this.stop();
    this.seq++;
  }
  save() {
    this.changed.emit();
  }
  start(value: string) {
    if (/^20\d\d-\d\d-\d\d$/.test(value)) {
      this.s.start = value;
      delete this.s.day;
      this.save();
    }
  }
  check(i: number) {
    const k = 'w' + (i + 1);
    this.s.checks = this.s.checks.includes(k) ? this.s.checks.filter((a) => a !== k) : [...this.s.checks, k];
    this.save();
  }
  async prepare() {
    const seq = ++this.seq;
    this.busy = true;
    this.index = 0;
    this.chosen = {};
    this.questions = [];
    this.error = '';
    const keys =
      this.page === 'diagnostic'
        ? diagnostic.map((id, i) => id + '-' + ((i % 3) + 1))
        : this.due.map((a) => a.key);
    try {
      const loaded = await Promise.all(
        keys.map(async (k) => {
          const d = await getLesson(k.slice(0, 2));
          this.contexts[k] = d;
          return d.questions[Number(k[3]) - 1];
        }),
      );
      if (seq === this.seq) this.questions = loaded;
    } catch {
      this.error = 'Suallar yüklənmədi. Səhifəni yenilə.';
    } finally {
      if (seq === this.seq) {
        this.busy = false;
        this.cd.markForCheck();
      }
    }
  }
  choose(q: Question, i: number) {
    if (this.chosen[q.id] !== undefined) return;
    this.chosen[q.id] = i;
    this.s.attempts.push({
      at: this.now,
      key: (this.page === 'diagnostic' ? 'diag-' : '') + q.id,
      choice: i,
      right: q.choices[i].right,
    });
    this.save();
  }
  stop() {
    clearInterval(this.timer);
    this.timer = undefined;
  }
  restart() {
    this.stop();
    this.round = 0;
    this.oral = undefined;
    this.seq++;
  }
  async interview() {
    this.stop();
    this.oral = undefined;
    this.revealed = false;
    if (!this.pool.length) return;
    const seq = ++this.seq;
    const id = this.pool[this.round++ % this.pool.length];
    try {
      const l = await getLesson(id);
      if (seq !== this.seq) return;
      this.oral = l;
      this.timeLeft = this.duration;
      const end = Date.now() + this.duration * 1000;
      if (this.duration)
        this.timer = window.setInterval(() => {
          this.timeLeft = Math.max(0, Math.ceil((end - Date.now()) / 1000));
          if (!this.timeLeft) this.stop();
          this.cd.markForCheck();
        }, 400);
    } catch {
      this.error = 'Sual yüklənmədi.';
    }
    this.cd.markForCheck();
  }
  async showStage(i: number) {
    this.stage = i;
    this.solution = '';
    this.error = '';
    const seq = ++this.seq;
    try {
      const r = await fetch('./project/' + this.project[i].file);
      if (!r.ok) throw Error();
      const contents = await r.text();
      if (seq === this.seq) this.solution = contents;
    } catch {
      this.error = 'Həlli fayl keçidindən yüklə.';
    }
    this.cd.markForCheck();
  }
  markStage() {
    const i = this.stage;
    this.s.project = this.s.project.includes(i)
      ? this.s.project.filter((n) => n !== i)
      : [...this.s.project, i];
    this.save();
  }
}
