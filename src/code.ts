import { Component, Input } from '@angular/core';
import { Icons } from './icons';
const re =
  /(\/\/.*|-- .*|"(?:\\.|[^"\\])*"|'[^']*'|\b(?:package|main|import|func|append|copy|go|make|int|map|range|for|return|if|else|select|case|chan|type|struct|var|defer|nil|error|string|SELECT|WHERE|FROM|UPDATE|INDEX|CREATE|TABLE|INSERT|JOIN|ON|BY|AS|VALUES)\b|\b\d+\b|\w+(?=\()|:=)/g;
function highlight(line: string) {
  return line
    .split(re)
    .map((s, i) => ({
      s,
      color:
        i % 2 === 0
          ? ''
          : s.startsWith('//') || s.startsWith('--')
            ? 'comment'
            : /^['"]/.test(s)
              ? 'str'
              : /^\d/.test(s)
                ? 'num'
                : /^(main|Println|append|make|copy)$/.test(s)
                  ? 'fn'
                  : 'kw',
    }));
}
@Component({
  selector: 'code-box',
  imports: [Icons],
  template: `<div class="editor">
    <div class="bar">
      <b class="golang">{{ file.endsWith('.go') ? 'Go' : '›_' }}</b
      ><strong>{{ file }}</strong
      ><button (click)="copy()" [attr.aria-label]="msg || 'Kopyala'" title="Kopyala">
        {{ msg }} <lucide-icon [name]="msg ? 'check' : 'copy'" [size]="16" />
      </button>
    </div>
    <pre
      tabindex="0"
    ><code>@for(row of lines;track $index){<span class="line" [class.current]="$index+1===active"><i>{{$index+1}}</i>@for(t of row;track $index){<span [class]="t.color">{{t.s}}</span>}</span>}</code></pre>
    <ng-content />
  </div>`,
})
export class CodeBox {
  @Input() active = 0;
  @Input() file = 'main.go';
  @Input() set code(s: string) {
    this.raw = s;
    this.lines = s.split('\n').map(highlight);
  }
  raw = '';
  msg = '';
  lines: ReturnType<typeof highlight>[] = [];
  async copy() {
    try {
      await navigator.clipboard.writeText(this.raw);
      this.msg = 'Kopyalandı';
    } catch {
      this.msg = 'Mətni seçib köçürün';
    }
    setTimeout(() => (this.msg = ''), 2100);
  }
}
