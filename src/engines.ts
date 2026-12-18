import type { Control, Params, Frame } from './sim';
export const settings: Record<string, Control[]> = {
  B2: [
    ['cap', 'Tutum', ['0', '1', '3']],
    ['scenario', 'Son əməl', ['Oxu', 'Yazmağa çalış']],
  ],
  B3: [['scenario', 'Ardıcıllıq', ['Üst-üstə düşən', 'Ardıcıl', 'Mutex']]],
  B5: [
    ['jobs', 'İşlər', 12],
    ['duration', 'Müddət (s)', 5],
    ['workers', 'İşçilər', 8],
    ['queue', 'Növbə', 6],
    ['db', 'DB limiti', 5],
    ['cancel', 'Ləğv anı (0 = yox)', 10],
  ],
  C3: [
    ['key', 'Açar', 50],
    ['scenario', 'Əməl', ['Axtar', 'Əlavə et', 'Yalnız indeks']],
    ['visible', 'Səhifə hamıya görünür', 1],
  ],
  C5: [['scenario', 'İzolyasiya', ['Read Committed', 'Repeatable Read']]],
  F4: [
    ['scenario', 'Yanaşma', ['UNIQUE', 'Şərtli UPDATE', 'Yoxla, sonra yaz']],
    ['requests', 'Müraciət', 100],
  ],
  D1: [
    ['scenario', 'Protokol', ['HTTP/2', 'HTTP/3']],
    ['latency', 'Gecikmə (ms)', 200],
    ['timeout', 'Limit (ms)', 500],
    ['dns', 'DNS keşdədir', 1],
    ['reuse', 'Hazır bağlantı', 1],
  ],
  E3: [
    ['delay', 'Gecikmə (s)', 5],
    ['read', 'Oxu anı (s)', 5],
    ['scenario', 'Oxu yeri', ['Replika', 'Öz yazını gör']],
  ],
  E4: [
    ['scenario', 'Bölgü', ['Modulo', 'Consistent hashing']],
    ['n', 'Açar sayı', 40],
  ],
  F3: [['scenario', 'Ssenari', ['Outbox + təkrar nəzarəti', 'Outbox yoxdur', 'Təkrar nəzarəti yoxdur']]],
  G1: [
    ['scenario', 'Model', ['İki dövr', '2 çağırış', '3 çağırış']],
    ['n', 'n', 25],
  ],
};
export function run(
  id: string,
  p: Params,
  step: (e: string, w: string, r: string[][], x?: Partial<Frame>) => void,
) {
  const s = p.scenario;
  if (id === 'B2') {
    const cap = [0, 1, 3][p.cap];
    const q: number[] = [];
    let closed = false;
    const emit = (e: string, w: string, send: string, recv: string) =>
      step(e, w, [
        ['G1 · ' + send, closed ? 'Bağlı' : 'Açıq · cap ' + cap, 'G2 · ' + recv],
        ['FIFO', ...q.map(String), q.length + '/' + cap],
      ]);
    emit('make(chan int, ' + cap + ')', 'FIFO ilk daxil olanı ilk çıxarır.', 'hazır', 'gözləyir');
    for (let n = 1; n <= cap + 1; n++) {
      if (q.length === cap) {
        emit(
          'ch ← ' + n,
          'Boş yer yoxdur. Qəbul edən hazır olana qədər göndərən dayanır.',
          'bloklandı',
          'hazır deyil',
        );
        if (!cap) {
          emit('←ch', 'Bufer yoxdur. Tərəflər eyni ötürmədə görüşür.', 'ötürdü', String(n));
          continue;
        }
        const old = q.shift();
        q.push(n);
        emit('←ch', 'Ən köhnə dəyər çıxdı, gözləyən yazı yerini tutdu.', String(n), String(old));
      } else {
        q.push(n);
        emit('ch ← ' + n, 'Qəbul edəni gözləmədən yazıldı.', String(n), 'hazır deyil');
      }
    }
    closed = true;
    emit('close(ch)', 'Göndərən daha yazmayacaq. Bufer itmir.', 'bağladı', 'oxuya bilər');
    while (q.length) {
      const v = q.shift();
      emit('←ch', 'Qalan element hələ etibarlıdır.', 'bitdi', v + ', true');
    }
    emit('v, ok := ←ch', 'Bağlı və boş kanal sıfır dəyər və false verir.', 'bitdi', '0, false');
    if (s)
      emit(
        'panic · send on closed channel',
        'Bağlı kanala yazı proqramda panic yaradır. Bağlayan tərəf bütün göndərişlərin bitdiyini bilməlidir.',
        'xəta',
        'bitdi',
      );
  }
  if (id === 'B3') {
    let value = 0;
    const local = [0, 0],
      counts = [0, 0];
    for (const g of s ? [0, 0, 0, 1, 1, 1] : [0, 1, 0, 1, 0, 1]) {
      const n = counts[g]++;
      if (!n) local[g] = value;
      else if (n === 1) local[g]++;
      else value = local[g];
      step(
        'G' + (g + 1) + ' · ' + ['oxu', 'artır', 'yaz'][n],
        (s === 2 ? (n === 2 ? 'Kilid buraxıldı. ' : 'Digər işçi kilidi gözləyir. ') : 'Kilid yoxdur. ') +
          (counts[1] === 3 && !s
            ? 'İkinci yazı birincini əvəz etdi.'
            : 'Bu, mümkün sadələşdirilmiş ardıcıllıqdır, planlaşdırıcı proqnozu deyil.'),
        [['G1 · ' + local[0], 'Sayğac · ' + value, 'G2 · ' + local[1]]],
        { output: String(value) },
      );
    }
  }
  if (id === 'B5') {
    const rate = Math.min(p.workers, p.db);
    let finished = 0,
      active = 0;
    for (let t = 0; t <= p.jobs * p.duration + 1; t++) {
      const cancel = t === p.cancel && t > 0;
      if (t && t % p.duration === 0) {
        finished += active;
        active = 0;
      }
      if (!cancel && p.duration) active = Math.min(rate, p.jobs - finished);
      const waiting = p.jobs - active - finished,
        slots = Math.min(p.queue, waiting);
      step(
        t + ' s',
        cancel
          ? 'Yalnız tamamlanmamış işlər ləğv edildi.'
          : !rate || !p.duration
            ? 'İcra üçün işçi, müddət və bağlantı müsbət olmalıdır.'
            : 'DB tələb edən işlərdə eyni anda ən çox ' +
              rate +
              ' iş başlayır. Dolu növbə istehsalçını saxlayır.',
        [
          [
            'Gözləyir ' + (cancel ? 0 : waiting),
            'İcrada ' + (cancel ? 0 : active),
            'Hazır ' + finished,
            'Ləğv ' + (cancel ? p.jobs - finished : 0),
          ],
          ['Mənbə ' + (cancel ? 0 : waiting - slots), 'Növbə ' + (cancel ? 0 : slots), 'DB ' + p.db],
        ],
        { output: (t ? finished / t : 0).toFixed(2) + ' iş/s' },
      );
      if (cancel || finished === p.jobs || !rate || !p.duration) break;
    }
  }
  if (id === 'C3') {
    const pages = [
      [10, 20, 30],
      [40, 50],
    ];
    const k = p.key,
      i = k < 40 ? 0 : 1;
    function emit(e: string, w: string, heap = '') {
      step(e, w, [
        ['Kök', ...pages.slice(1).map((a) => '≥ ' + a[0])],
        ...pages.map((a, j) => ['Yarpaq ' + (j + 1), ...a.map((x) => (x === k ? '[' + x + ']' : String(x)))]),
        ...(heap ? [[heap]] : []),
      ]);
    }
    emit(
      'Kökdə ' + k + ' axtar',
      'Sadə B+ ağacıdır. Hər yarpaqda 3 açar həddi şərtidir. PostgreSQL səhifəni baytla idarə edir.',
    );
    const a = pages[i];
    emit('Yarpaq ' + (i + 1), 'Sərhədə bərabər açar sağa gedir.');
    if (s === 1 && !a.includes(k)) {
      a.push(k);
      a.sort((x, y) => x - y);
      emit('Açar əlavə edildi', 'Sıralama saxlanılır.');
      if (a.length > 3) {
        pages.splice(i + 1, 0, a.splice(2));
        emit('Page split', 'Sağ səhifənin ilk açarı kökə ayırıcı kimi qalxdı.');
      }
    } else if (!a.includes(k)) emit('Tapılmadı', 'Bu yarpaqda daha uyğun açar yoxdur.');
    else if (s === 2 && p.visible)
      emit(
        'Index-only scan',
        'Bütün tələb edilən sütunlar indeksdə, səhifə isə all-visible vəziyyətindədir. Heap yoxlanmadı.',
      );
    else
      emit(
        'Heap keçidi',
        s === 1
          ? 'Bu modeldə açar unikaldır, ikinci dəfə yazılmadı.'
          : 'TID səhifə və sətir nömrəsidir. Görünmə üçün heap yoxlanır.',
        'TID (1, ' + k / 10 + ') · id=' + k,
      );
  }
  if (id === 'C5') {
    for (let t = 0; t <= 4; t++) {
      const committed = t >= 3,
        v = t === 4 && !s ? 80 : 100;
      step(
        ['BEGIN', 'A · SELECT', 'B · BEGIN + UPDATE', 'B · COMMIT', 'A · SELECT'][t],
        [
          'Hələ oxu görüntüsü yoxdur.',
          'S1 görüntüsündə balans 100-dür.',
          'Yeni versiya yalnız B üçün görünür.',
          'B təsdiqlədi. Köhnə versiya hələ silinməyib.',
          s ? 'A əvvəlki S1 görüntüsündən oxuyur.' : 'Yeni sorğu S2 götürdü.',
        ][t],
        [
          [
            'Sessiya A',
            t ? (t === 4 ? 'SELECT ' + v : 'SELECT 100') : 'BEGIN',
            t ? (t === 4 && !s ? 'S2' : 'S1') : '—',
          ],
          ['Sessiya B', committed ? 'COMMIT' : t === 2 ? 'UPDATE 80' : '—'],
          ['v1 · 100', ...(t >= 2 ? ['v2 · 80' + (!committed ? ' (gözləyir)' : '')] : [])],
        ],
        { output: t ? String(v) : '' },
      );
    }
  }
  if (id === 'F4') {
    const n = p.requests;
    const rows = (a: number, c: number) => [
      ['API 1 · K1', 'Yer 7', 'API 2 · K2'],
      ['Uğur ' + a, 'Konflikt ' + c, 'Aktiv bron ' + a],
    ];
    step('Oxu', 'Hər iki API eyni boş yeri görə bilər.', rows(0, 0));
    let active = 0;
    for (let i = 1; i <= n; i++) {
      const ok = s === 2 || !active;
      if (ok) active++;
      if (i <= 2 || i === n)
        step(
          'K' + i + ' · ' + (ok ? 'bron' : '409'),
          s === 2
            ? 'Hamı köhnə boş nəticəyə inanır. Ayrı yazılar bir-birini qorumur.'
            : s
              ? 'UPDATE … WHERE free yalnız ilk dəfə sətir dəyişir.'
              : 'UNIQUE eyni yerə ikinci bronu rədd edir.',
          rows(active, i - active),
          { output: [active, i - active, active].join('/') },
        );
    }
    if (n)
      step(
        'K1 təkrar gəlir',
        'Eyni açar və eyni məzmun üçün saxlanmış cavab qayıdır. Bu, yeni müştəri konflikti deyil.',
        rows(active, n - active),
        { output: [active, n - active, active].join('/') },
      );
  }
  if (id === 'D1') {
    const route: [string, number][] = [];
    if (!p.reuse) {
      route.push(['DNS', p.dns ? 0 : p.latency]);
      if (!s) route.push(['TCP', p.latency]);
      route.push([s ? 'QUIC + TLS' : 'TLS', p.latency]);
    }
    route.push([s ? 'HTTP/3' : 'HTTP/2', p.latency], ['Proxy', 3], ['Go', 7], ['DB', 15]);
    let ms = 0;
    const rows: string[][] = [];
    for (const [event, delta] of route) {
      ms += delta;
      rows.push([event, '+' + delta + ' ms', ms + ' ms']);
      step(
        event,
        ms > p.timeout
          ? 'Vaxt limiti keçildi, növbəti mərhələ başlamır.'
          : 'Tədris üçün nümunə müddətlərdir. ' +
              (p.reuse
                ? 'Hazır bağlantı ilkin razılaşmaları ötürür.'
                : event === 'DNS' && p.dns
                  ? 'Ad keşdən tapıldı.'
                  : 'Vaxt əvvəlki mərhələyə əlavə olunur.'),
        rows,
        { output: ms > p.timeout ? 'Vaxt bitdi' : ms + ' ms' },
      );
      if (ms > p.timeout) break;
    }
  }
  if (id === 'E3') {
    const early = p.read < p.delay;
    step('0 s · yazı', 'Əsas qovşaq yazını təsdiqlədi.', [
      ['Primary · Lalə', p.delay + ' s', 'Replika · ' + (p.delay ? 'Aysel' : 'Lalə')],
    ]);
    if (!early)
      step(p.delay + ' s · tətbiq', 'Replika jurnalı oxudu.', [['Primary · Lalə', 'Replika · Lalə']]);
    step(
      p.read + ' s · oxu',
      early ? 'Replika geri qalır. Sessiya üçün əsas qovşaqdan oxumaq olar.' : 'Görünən versiyalar eynidir.',
      [['Sorğu', s ? 'Primary' : 'Replika', early && !s ? 'Aysel' : 'Lalə']],
      { output: early && !s ? 'Aysel' : 'Lalə' },
    );
    if (early)
      step(p.delay + ' s · çatdı', 'Replika indi yeni versiyanı görür.', [
        ['Primary · Lalə', 'Replika · Lalə'],
      ]);
  }
  if (id === 'E4') {
    const hash = (x: number) => Math.imul(x + 13, 2654435761) >>> 0;
    function slot(x: number, n: number) {
      if (!s) return hash(x) % n;
      const points = [0.12, 0.46, 0.8, 0.64].slice(0, n);
      const j = points.findIndex(
        (v) => v >= hash(x) / 2 ** 32 && v === Math.min(...points.filter((y) => y >= hash(x) / 2 ** 32)),
      );
      return j < 0 ? 0 : j;
    }
    const keys = Array.from({ length: p.n }, (_, i) => i + 1);
    for (const n of [3, 4]) {
      const moved = keys.filter((k) => slot(k, n) !== slot(k, 3)).length;
      step(
        n + ' qovşaq',
        s
          ? 'Saat istiqamətində ilk qovşaq seçilir. Halqa mövqeləri 12%, 46%, 80% və yeni 64%-dir.'
          : 'Hər açar üçün hash % N hesablanır. * köçən açarı göstərir.',
        Array.from({ length: n }, (_, i) => [
          'Q' + (i + 1),
          ...keys.filter((k) => slot(k, n) === i).map((k) => (slot(k, 3) !== i ? '*' : '') + k),
        ]),
        { output: moved + ' açar · ' + (p.n ? (100 * moved) / p.n : 0).toFixed(1) + '%' },
      );
    }
  }
  if (id === 'F3') {
    const states = [
      ['COMMIT', 'Sifariş və hadisə eyni tranzaksiyada yazılır.', 'gözləyir', '0'],
      ['Proses dayandı', 'Yaddaşdakı iş itdi. Diskdəki qeyd qalır.', 'gözləyir', '0'],
      ['Bərpa → publish', 'Göndərici saxlanmış E7-ni yenidən tapır.', 'E7', '1'],
      ['ACK itdi', 'Təsdiq gəlmədiyi üçün yenidən çatdırılma mümkündür.', 'E7', '1'],
      [
        'Təkrar E7',
        s === 2
          ? 'Qoruma yoxdur. Yan təsir təkrarlandı.'
          : 'E7 və yan təsir bir tranzaksiyada qeydə alındı. İkinci emal buraxıldı.',
        'ACK',
        s === 2 ? '2' : '1',
      ],
    ];
    if (s === 1)
      states.splice(
        0,
        5,
        ['COMMIT', 'Yalnız sifariş saxlandı.', 'boş', '0'],
        ['Dayanma', 'Göndərişdən əvvəl proses dayandı. Hadisəni bərpa edəcək qeyd yoxdur.', 'itdi', '0'],
      );
    for (const [e, w, a, v] of states)
      step(e, w, [['DB · 1', 'Outbox · ' + a, 'Yan təsir · ' + v]], { output: v });
  }
  if (id === 'G1') {
    const n = p.n;
    if (s) {
      const k = s + 1;
      for (let d = 0; d <= Math.min(4, Math.max(n - 1, 0)); d++) {
        const depth = d === 4 ? n - 1 : d,
          total = (k ** (depth + 1) - 1) / (k - 1);
        step(
          'Dərinlik ' + depth,
          'Hər daxili düyündən ' +
            k +
            ' çağırış çıxır. n ≤ 1 baza halıdır. İlk dörd səviyyə çəkilir. Cəm (kⁿ − 1) / (k − 1), n = 0 üçün 1.',
          [['Ümumi çağırış', String(total)]],
          { tree: k, depth, output: String(total) },
        );
      }
    } else {
      let inner = 0;
      for (let i = 0; i <= n; i++) {
        if (i) inner += n - i + 1;
        step(
          i === n ? 'Dövr bitdi' : 'i = ' + i,
          'Hər sətir bir xana qısalır. Tamamlanan hər daxili dövrün sonda bir uğursuz şərt yoxlaması var.',
          [
            ['Xarici ' + i, 'Daxili ' + inner],
            ['i yoxlaması ' + (i + 1), 'j yoxlaması ' + (inner + i)],
          ],
          { depth: i, output: String(inner) },
        );
      }
    }
  }
}
