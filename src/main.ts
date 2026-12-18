import 'zone.js';
import { dailyPlan } from './data/plan';
import { StudyPages } from './workspace';
import { Component, HostListener, ChangeDetectorRef, inject } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Icons } from './icons';
import { Lab } from './lab';
import { CodeBox } from './code';
import { getLesson, Lesson, Question, sources, verifyAttempts } from './data/lesson';
import {
  modules,
  names,
  ids,
  priority,
  group,
  name,
  subjects,
  labs,
  labId,
  related,
  search,
} from './data/catalog';
import { today, fresh, State, score, parseState, mastered, progress, review } from './store';
const KEY = 'akademiya-v1';
@Component({ selector: 'go-app', imports: [Icons, Lab, CodeBox, StudyPages], templateUrl: 'app.html' })
class Academy {
  cd = inject(ChangeDetectorRef);
  modules = modules;
  ids = ids;
  names = names;
  name = name;
  priority = priority;
  subjects = subjects;
  labs = labs;
  group = group;
  related = related;
  labId = labId;
  search = search;
  sources = sources;
  nav = ['Bu gün', 'Mövzular', 'Laboratoriya', 'Layihəm', 'Müsahibə', 'Təkrar', 'Lüğət'];
  navIcons = [
    'house',
    'book-open',
    'flask-conical',
    'folder-kanban',
    'messages-square',
    'repeat-2',
    'book-a',
  ];
  routes = ['today', 'topics', 'labs', 'project', 'interview', 'review', 'glossary'];
  icons = ['braces', 'cpu', 'database', 'globe', 'boxes', 'workflow', 'binary', 'server'];
  s: State = fresh();
  page = '';
  part = '';
  l?: Lesson;
  expanded = 0;
  collapsed = false;
  menu = false;
  query = '';
  modal = '';
  warn = '';
  status = '';
  scale = 1;
  wide = false;
  activeNode = 0;
  answers: Record<string, number> = {};
  token = 0;
  jump(id: string) {
    document.getElementById(id)?.scrollIntoView();
  }
  constructor() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) this.s = parseState(raw);
    } catch {
      this.warn = 'Saxlama bağlıdır və ya məlumat korlanıb. JSON nüsxəsi yaradın.';
    }
    this.route();
  }
  get percent() {
    return progress(this.s);
  }
  get due() {
    return review(this.s).filter((x) => x.due <= today());
  }
  passed(id: string) {
    return mastered(this.s, id);
  }
  score(id: string) {
    return score(this.s, id);
  }
  toggle(list: string[], id: string) {
    if (list.includes(id)) list.splice(list.indexOf(id), 1);
    else list.push(id);
    this.save();
  }
  save() {
    if (this.warn) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(this.s));
    } catch {
      this.warn = 'Dəyişikliklər yalnız bu pəncərədə saxlanır. Nüsxə ixrac edin.';
    }
  }
  closeMenu() {
    this.menu = false;
  }
  go(path: string) {
    this.menu = false;
    this.modal = '';
    this.query = '';
    if (location.hash === '#/' + path) this.route();
    else location.hash = '/' + path;
  }
  @HostListener('window:hashchange') async route() {
    const seq = ++this.token;
    let [page, id] = location.hash.slice(2).split('/');
    if (!page) {
      page = 'lesson';
      id = this.s.last;
      history.replaceState(null, '', '#/lesson/' + id);
    }
    this.status = '';
    this.part = id || '';
    this.page = page;
    this.modal = '';
    this.menu = false;
    this.l = undefined;
    this.wide = false;
    this.scale = 1;
    this.activeNode = 0;
    this.answers = {};
    window.scrollTo(0, 0);
    if (page === 'today') {
      this.s.day = dailyPlan(this.s);
      this.save();
    }
    if (![...this.routes, 'plan', 'diagnostic', 'lesson', 'lab'].includes(page)) {
      this.go('topics');
      return;
    }
    if (page === 'lesson' || page === 'lab') {
      if (!ids.includes(id)) {
        this.go('lesson/' + this.s.last);
        return;
      }
      if (page === 'lab' && !labs.includes(labId(id))) {
        this.go('lesson/' + id);
        return;
      }
      this.expanded = group(id);
      this.s.last = id;
      this.save();
      try {
        const l = await getLesson(id);
        if (this.token === seq) {
          this.l = l;
          this.cd.markForCheck();
          const anchor = location.hash.split('/')[3];
          if (anchor) setTimeout(() => this.jump(anchor), 80);
          document.title = l.title + ' · Go Backend Akademiyası';
        }
      } catch (e) {
        console.error(e);
        this.status = 'Dərs yüklənmədi. Bağlantını yoxlayın.';
        this.cd.markForCheck();
      }
    } else document.title = 'Go Backend Akademiyası';
  }
  @HostListener('document:keydown', ['$event']) key(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      this.wide = false;
      this.modal = '';
      this.menu = false;
      this.query = '';
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('find')?.focus();
    }
  }
  open(m: string) {
    this.modal = m;
    this.menu = false;
    this.query = '';
    setTimeout(() => document.querySelector<HTMLElement>('dialog button')?.focus());
  }
  answer(q: Question, i: number, prefix = '') {
    if (this.answers[q.id] != null) return;
    this.answers[q.id] = i;
    this.s.attempts.push({ key: prefix + q.id, at: today(), choice: i, right: q.choices[i].right });
    this.save();
  }
  download(content: string, file: string) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    a.download = file;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  }
  backup() {
    this.download(JSON.stringify(this.s, null, 2), 'akademiya-' + today() + '.json');
  }
  async restore(raw: string) {
    const data = parseState(raw);
    await verifyAttempts(data.attempts);
    if (!confirm('Hazırkı məlumatlar ehtiyat nüsxəsi ilə əvəz edilsin?')) return;
    this.replace(data);
  }
  replace(data: State) {
    try {
      localStorage.setItem(KEY + '-backup', JSON.stringify(this.s));
      localStorage.setItem(KEY, JSON.stringify(data));
      this.warn = '';
    } catch {
      this.warn = 'Ehtiyat nüsxəsi saxlanmadı. JSON ixracından istifadə et.';
    }
    this.s = data;
    this.go('lesson/' + this.s.last);
  }
  async upload(file?: File) {
    if (!file) return;
    try {
      await this.restore(await file.text());
    } catch {
      alert('Fayl yanlışdır. Mövcud məlumatlar dəyişmədi.');
    }
  }
  async undo() {
    try {
      await this.restore(localStorage.getItem(KEY + '-backup') || '');
    } catch {
      alert('İstifadəyə yararlı əvvəlki nüsxə yoxdur.');
    }
  }
  reset() {
    if (confirm('Bütün qeydlər, nəticələr və ayarlar sıfırlansın?')) this.replace(fresh());
  }
  solutionFile(l: Lesson) {
    return l.id === 'H3' ? 'limit_test.go' : l.id === 'A6' ? 'bench_test.go' : this.file(l);
  }
  file(l: Lesson) {
    return l.code.startsWith('package') ? 'main.go' : l.id[0] === 'C' ? 'demo.sql' : 'model.txt';
  }
}
bootstrapApplication(Academy).catch(console.error);
