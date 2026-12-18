import { days, today, mastered, score, State } from '../store';
export const weeks = [
  ['Go və yaddaş', 'A1 A2 A3', 'G1 D1', 'İki slice üçün yaddaş sxemi çək və ünvanları yoxla.'],
  ['HTTP və xətalar', 'A4 H1 H3', 'G2 D2', 'Lokal endpoint üçün 200, 400 və 500 testləri yaz.'],
  ['Paralel icra', 'B1 B2 B3', 'G3 D3', 'İki işçini kilidlə və -race ilə yoxla.'],
  ['Ləğv və yük', 'B4 B5', 'G4 D4', 'Yavaş işçinin ləğv olunduğunu testlə təsdiq et.'],
  ['Sorğu və indeks', 'C1 C3 C6', 'G5 D5', 'İndeksdən əvvəl və sonra planı müqayisə et.'],
  ['Tranzaksiyalar', 'C4 C5 H2', 'G6 D6', 'İki sessiyada 100 və 80 nəticələrini təkrarla.'],
  ['Şəbəkə və performans', 'D1 D2 A6', 'G1 D5', 'Soyuq və isti bağlantı büdcəsini hesabla.'],
  ['Paylanmış məlumat', 'E1 E3 E4 E5', 'G2 D1', 'Gecikmiş oxu və açar köçünü modelləşdir.'],
  ['Sistem dizaynı', 'F1 F2 F3 F4', 'G3 D2', 'Bir bilet üçün 100 müraciətin nəticəsini əsaslandır.'],
  [
    'İnteqrasiya və müsahibə',
    'G1 G2 G3 H6',
    'G5 D4',
    'Monitorinq demosunu 5 dəqiqəyə təqdim et və üç suala cavab ver.',
  ],
].map(([name, list, extra, outcome]) => ({ name, list: list.split(' '), extra: extra.split(' '), outcome }));
export const diagnostic = ['A1', 'A3', 'B2', 'B4', 'C3', 'C5', 'D2', 'E3', 'G1', 'H1'];
export const weekIndex = (start: string, now = today()) =>
  Math.min(9, Math.max(0, Math.floor(days(now, start) / 7)));
const tasks = {
  read: { work: 'Dərs və təxmin', cost: 20, anchor: '' },
  quiz: { work: 'Bilik testi', cost: 10, anchor: 'quiz' },
  practice: { work: 'Praktik tapşırıq', cost: 25, anchor: 'practice' },
  extra: { work: 'Qısa məşq', cost: 15, anchor: 'practice' },
};
function finished(s: State, item: string) {
  const [id, kind] = item.split(':');
  return kind === 'read' ? s.read.includes(id) : kind === 'quiz' ? score(s, id) >= 2 : s.done.includes(id);
}
export function dailyPlan(s: State, now = today()) {
  if (s.day?.date === now) return s.day;
  const week = weekIndex(s.start, now);
  const items = new Set((s.day?.items ?? []).filter((item) => !finished(s, item)));
  const next = weeks.flatMap((w) => w.list).find((id) => !mastered(s, id));
  if (next) for (const task of ['read', 'quiz', 'practice']) items.add(next + ':' + task);
  for (const id of weeks[week].extra) if (id !== next) items.add(id + ':extra');
  return { date: now, items: [...items].filter((item) => !finished(s, item)) };
}
export function agenda(s: State, now = today()) {
  let left = s.minutes;
  return dailyPlan(s, now).items.map((item) => {
    const [id, kind] = item.split(':');
    const task = tasks[kind as keyof typeof tasks];
    const later = left < task.cost;
    if (!later) left -= task.cost;
    return { id, ...task, later, finished: finished(s, item) };
  });
}
export const stages = [
  [
    'Lokal sınaq serveri',
    '01_test.go',
    'H1',
    'mux := http.NewServeMux()',
    '/ok, /slow və /fail marşrutlarını yaz. Yavaş cavabı 200 ms gecikdir.',
    'go test -run TestServer',
    'İki 200 və bir 500 cavabı gəlir.',
  ],
  [
    'Vaxt həddi olan klient',
    '02_test.go',
    'B4',
    'ctx, cancel := context.WithTimeout(parent, limit)',
    'Yalnız sınaq serverindəki üç yola icazə ver. Nəqliyyat xətasını HTTP 500-dən ayır.',
    'go test -run TestClient',
    '30 ms həddində /slow vaxtı aşır. /fail server xətasıdır.',
  ],
  [
    'İşçi hovuzu və dayanma',
    '03_test.go',
    'B5',
    'jobs := make(chan int)',
    'İki işçi yarat. Ləğvdə yeni işi saxla, kanalı bağla və Wait ilə çıxışı gözlə.',
    'go test -race -run TestPool',
    'Nəticələr giriş sırasındadır. Ləğv edilən işçi asılı qalmır.',
  ],
  [
    'PostgreSQL tarixçəsi',
    '04.sql',
    'C3',
    'CREATE TABLE monitors(id bigint PRIMARY KEY, path text NOT NULL);',
    'Xarici açarları, son yoxlamalar indeksini və tək açıq insident qaydasını qur. Yalnız ayrıca boş təcrübə bazasında icra et.',
    'psql -X -v ON_ERROR_STOP=1 -d practice -f 04.sql',
    'Son iki hadisə b, a sırasındadır.',
  ],
  [
    'İnsidentin həyat dövrü',
    '05_test.go',
    'C5',
    'type incident struct { failures int; active bool }',
    'Bir monitorun hadisələrini sıra ilə qəbul et. Təkrar ID-ni burax. Üçüncü uğursuzluqda aç, uğurda bağla.',
    'go test -run TestIncident',
    'a,b,b,c,d,c yalnız bir insident açır. e onu bağlayır.',
  ],
  [
    'Planlaşdırıcı və outbox',
    '06_test.go',
    'F3',
    'type entry struct { ID string; Due, Attempts int; Sent bool }',
    'Süni saat qur. İnsidenti və hadisəni bir vəziyyətdə saxla. Təsdiqi itir, vəziyyəti JSON-dan bərpa et, 1, 2, 4 saniyəlik artan fasilələr tətbiq et.',
    'go test -run TestRetry',
    'Eyni ID iki dəfə göndərilir, qəbul edən yan təsiri bir dəfə edir.',
  ],
  [
    'Yük təcrübəsi',
    '07_test.go',
    'F1',
    'rate := 100000.0 / 60',
    'Orta müddəti 120 ms götür. 32 lokal sorğunu 4 işçi ilə ölç. Sonra 8 işçi ilə müqayisə et.',
    'go test -v -run TestCapacity -bench BenchmarkLocal -benchmem',
    'Nəzəri yük 1666,67/s və orta paralellik 200-dür. Bu, real benchmark nəticəsi deyil.',
  ],
  [
    'İnteqrasiya və demo',
    '08_test.go',
    'H6',
    'slog.Info("check", "id", id)',
    'Planlayıcı → işçilər → lokal HTTP → nəticə → insident yolunu göstər. SQL miqrasiyası ayrıca konteynerdədir. Logdakı opened_total sayğacını izlə.',
    'docker compose up --abort-on-container-exit --exit-code-from exercise',
    'Dörd yoxlama, bir açılış və sonda aktiv insident yoxdur.',
  ],
].map(([name, file, id, start, task, cmd, goal]) => ({ name, file, id, start, task, cmd, goal }));
export const glossary = `Slice|Massiv üzərində uzunluğu və tutumu olan pəncərə|a[:2]|A1
Pointer|Dəyişənin ünvanını daşıyan dəyər|&n|A2
Interface|Tələb olunan metodların müqaviləsi|io.Reader|A3
Sentinel|Məlum halı bildirən xəta|io.EOF|A4
Rune|Unicode kod nöqtəsi|'ə'|A5
Allocation|Yaddaş sahəsi ayrılması|make([]int, 5)|A6
Goroutine|Go tərəfindən planlaşdırılan icra vahidi|go work()|B1
Channel|Tipli ötürmə kanalı|chan int|B2
Lock · kilid|Ortaq vəziyyətə girişi məhdudlaşdırır|mu.Lock()|B3
Deadline|Əməliyyatın son vaxtı|200 ms sonra|B4
Backpressure|Yavaş tərəf mənbəni saxlayır|Dolu növbə|B5
JOIN|Cədvəlləri əlaqələndirən əməl|orders JOIN users|C1
Index · indeks|Axtarışı asanlaşdıran əlavə struktur|B-tree|C3
Snapshot|Görünən versiyalar toplusu|İlk SELECT|C4
Deadlock|İşlər bir-birini gözləyir|A→B, B→A|C5
Latency|Bir əməliyyatın gecikməsi|40 ms|D1
Throughput|Vaxt vahidində iş həcmi|200 iş/s|D1
Handshake|Bağlantı qurmaq üçün razılaşma|SYN, SYN-ACK, ACK|D1
DNS|Adı ünvana uyğunlaşdıran sistem|localhost → 127.0.0.1|D1
QUIC|UDP üzərində təhlükəsiz axınlar|HTTP/3|D2
Replication lag|Surətin geri qalması|v1 əvəzinə gec gələn v2|E3
Sharding|Məlumatın hissələrə bölünməsi|hash % 3|E4
Quorum|Qərar üçün yetərli iştirakçı sayı|5-dən 3|E6
RPS|Saniyədə sorğu sayı|600/60=10|F1
TTL|Keşdə qalma müddəti|30 s|F2
ACK|Qəbul təsdiqi|E7 emal olundu|F3
Idempotency|Təkrar əməl əlavə təsir yaratmır|K1 ilə bir bron|F4
Big O|İş artımının yuxarı həddi|O(n²)|G1
Middleware|Sorğu ətrafında icra olunan qat|Jurnal yazısı|H1
Migration|Sxemin versiyalı dəyişməsi|ALTER TABLE|H2
Readiness|Sorğu qəbul etməyə hazırlıq|503|H6`
  .split('\n')
  .map((line) => line.split('|'));
