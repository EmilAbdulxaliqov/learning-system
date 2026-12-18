import { Component, Input, OnChanges, OnDestroy } from '@angular/core';
import { Icons } from './icons';
import { CodeBox } from './code';
import { Lesson } from './data/lesson';
import { controls, initial, simulate, sliceCode, Frame } from './sim';
import { name, labId } from './data/catalog';
@Component({ selector: 'lab-view', imports: [Icons, CodeBox], templateUrl: 'lab.html' })
export class Lab implements OnChanges, OnDestroy {
  @Input({ required: true }) lesson!: Lesson;
  @Input() reduced = false;
  @Input() standalone = false;
  @Input() step = 0;
  name = name;
  id = '';
  params = { ...initial };
  options = controls;
  frames: Frame[] = [];
  index = 0;
  speed = 1;
  timer?: number;
  choice = -1;
  detail = '';
  zoom = 1;
  tab = 0;
  wide = false;
  get frame() {
    return this.frames[this.index];
  }
  get code() {
    return this.id === 'A1' ? sliceCode(this.lesson.code, this.params) : this.lesson.code;
  }
  get answer() {
    return (this.params.limit + this.params.copy + this.params.mutate + 1) % 3;
  }
  get choices() {
    const [a, b] = this.frames.at(-1)!.output!.split('\n');
    const other = a.includes('99') ? a.replace('99', '30') : a.replace('30', '99');
    const options = [other, b];
    options.splice(this.answer, 0, a);
    return options;
  }
  get leaves() {
    return this.frame.rows.filter((row) => row[0].startsWith('Yarpaq'));
  }
  get filename() {
    return this.code.startsWith('package') ? 'main.go' : this.id.startsWith('C') ? 'demo.sql' : 'model.txt';
  }
  get lanes() {
    return this.frame.rows[0];
  }
  get queue() {
    return this.frame.rows[1].slice(1, -1);
  }
  get duration() {
    return Number.parseInt(this.frames.at(-1)!.rows.at(-1)![2]) || 1;
  }
  ms(s: string) {
    return Number.parseInt(s);
  }
  ngOnChanges() {
    this.id = labId(this.lesson.id);
    this.params = { ...initial, scenario: this.lesson.id === 'C4' ? 1 : 0, n: this.id === 'E4' ? 24 : 4 };
    this.tab = this.id === 'A1' ? 0 : 1;
    this.reset(true);
    if (this.step > 0) this.move(this.step);
  }
  reset(fresh = false) {
    this.stop();
    this.frames = simulate(this.id, this.params);
    this.index = this.id === 'A1' && fresh ? 1 : 0;
    this.detail = '';
    if (fresh) this.choice = -1;
  }
  change(k: string, n: number) {
    this.params[k] = n;
    this.reset(true);
  }
  move(i: number) {
    this.stop();
    this.index = Math.min(this.frames.length - 1, Math.max(0, i));
    this.detail = '';
  }
  play() {
    if (this.frames.length < 2) return;
    if (this.timer) return this.stop();
    if (this.index === this.frames.length - 1) this.index = 0;
    this.detail = '';
    this.timer = window.setInterval(
      () => {
        this.index++;
        if (this.index === this.frames.length - 1) this.stop();
      },
      (this.reduced ? 2400 : 1300) / this.speed,
    );
  }
  stop() {
    clearInterval(this.timer);
    this.timer = undefined;
  }
  ngOnDestroy() {
    this.stop();
  }
  values(v: number | string[]): (string | number)[] {
    return Array.isArray(v) ? v : this.labels(v + 1);
  }
  optionValue(v: string | number, i: number) {
    return typeof v === 'number' ? v : i;
  }
  min = Math.min;
  floor = Math.floor;
  labels(n: number) {
    return Array.from({ length: n }, (_, i) => i);
  }
}
