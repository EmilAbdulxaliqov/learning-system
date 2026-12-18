# İcra vəziyyəti

## Plan və qəbul meyarları

1. A1 dərsini kod, yaddaş diaqramı, təxmin, qeyd və testlə qur.
2. B2, C5 və G1 ilə fərqli simulyasiya növlərini yoxla. Qalan laboratoriyaları eyni idarəetməyə qoş.
3. P0 yolunu, monitorinq praktikasını və P1/P2 materiallarını tamamla.
4. Məzmunu, simulyasiyaları, lokal nümunələri, ekranları və istehsal yığımını yoxla.

Dərs üçün meyarlar məqsəd, ilkin bilik, izah, vizual, nümunə, səhv təhlili, iki ipucu, həll, üç izahlı sual, müsahibə, ingiliscə cavab və tərcümə, mənbə və əlaqəli dərslərdir. Laboratoriya üçün əsas meyarlar parametr dəyişəndə yenidən hesablama, addımlar arasında geri dönüş və gözlənilən nəticədir.

## Məzmun reyestri

| Modul | P0 | P1 | P2 | Laboratoriya |
|---|---|---|---|---|
| Go və yaddaş | A1–A4 | A5, A6 | — | L1 · A1 |
| Paralel icra | B1–B5 | — | B6 | L2 · B2, L3 · B3, L4 · B5 |
| PostgreSQL və SQL | C1, C3–C6 | C2 | — | L5 · C3, L6 · C4/C5 |
| Şəbəkə və əməliyyat sistemi | D1, D2 | D3–D5 | D6 | L8 · D1/D2 |
| Paylanmış sistemlər | E1, E3–E5 | E2, E6 | — | L9 · E3, L10 · E4 |
| Sistem dizaynı | F1–F4 | F5, F6 | — | L7 · F4, L11 · F3 |
| Alqoritmlər və strukturlar | G1–G3 | G4–G6 | — | L12 · G1 |
| Backend praktikası | H1–H3 | H4–H6 | — | M1–M8 monitorinq məşqi |

Tamamlanıb — 30 P0, 16 P1, 2 P2, 144 sual, 48 praktik tapşırıq və həll, L1–L12, M1–M8. Qalan dərs, laboratoriya və layihə ID-si yoxdur. 14 dərs 12 laboratoriyadan istifadə edir. Digər 34 dərsdə addımların ayrı izahları olan sxemlər var.

M1 lokal HTTP, M2 vaxt həddi, M3 işçilər, M4 PostgreSQL, M5 insident, M6 planlama və outbox, M7 ölçmə, M8 inteqrasiya və demo. Fayllar `public/project` daxilindədir.

## Əl ilə məzmun yoxlaması

| Dərs | Nə yoxlanıldı |
|---|---|
| A1 | 99-un ortaq massivin üçüncü xanasına yazılması, məhdud tutum, copy və əvvəlki birbaşa yazı |
| B2 | Tutum 0-da görüş, buferin boşaldılması və bağlandıqdan sonra ok nəticəsi |
| C5 | İki sessiya, köhnə və yeni versiyanın görünməsi, 80 və 100 nəticələri |
| D1 | Dörd gediş-gəlişin vaxtı, hazır bağlantı və QUIC yolu |
| E3 | Gecikən replika, təsdiqdən sonrakı köhnə oxu və öz yazını görmək |
| F4 | Eyni açarla təkrar və ayrı müştəri konfliktinin fərqi, 1/99/1 |
| G1 | n=4 üçün 4 xarici və 10 daxili icra, 14 daxili şərt yoxlaması, 15 və 40 çağırış |
| H3 | 0, 1, 50, 51 üçün sərhəd testi və gözləntinin faktiki cavabla müqayisəsi |

## Yoxlama nəticələri

- `npm run typecheck`, `npm run lint`, `npm test` və `npm run build` keçdi. Məzmun və daxili ID-lər, Bakı vaxtı, növbəti günə keçid, 1/3/7/14 intervalları, mənimsəmə faizi, düzgün və korlanmış ehtiyat nüsxələri yoxlanıldı.
- Chromium-da 1440, 768, 390 px enlərdə A1, laboratoriyalar, tünd rejim, klaviatura, axtarış, qeyd, əlfəcin, yenidən açılış, test nəticəsi və birbaşa keçidlər sınaqdan keçirildi. Mobil menyu və Kod / Vizual / İzah keçidləri yoxlanıldı. 48 dərsin hər biri açıldı.
- Diaqnostika, təkrar, vaxtsız müsahibə, planın tarix seçimi, layihə arxivi, JSON ixracı, sıfırlama və idxal brauzerdə yoxlanıldı. Yanlış fayl əvvəlki məlumatı saxladı.
- Go 1.25.5 ilə 48 Go bloku formatlanıb işə salındı və ya test edildi. PostgreSQL 17-də 12 SQL bloku təcrid edilmiş bazalarda icra edildi. M4 miqrasiyası ayrıca yoxlanıldı.
- Monitorinq məşqində 7 Go testi, `go test -race ./...`, 4 və 8 işçili lokal benchmark, Docker Compose ilə PostgreSQL başlanğıcı və Go testləri keçdi.
- Dərslərdə verilən mənbə ünvanlarının açılması yoxlanıldı. Kitab və kurs mətnləri köçürülməyib. Ödənişli mənbələrin bütün fəsilləri ayrıca tutuşdurulmayıb.

## Sərhədlər

Vaxtlar və tutum modelləri tədris üçündür. Real Go planlayıcısı, PostgreSQL daxili səhifə formatı və şəbəkə gecikməsi ilə eynilik vəd edilmir. M7-də 1 667 yoxlama/saniyə tələb hesabıdır. Go testləri yaddaşda, SQL məşqi ayrıca işləyir. Müsahibə qiymətləndirməsi istifadəçiyə aiddir. Brauzer yoxlaması Chromium-da aparılıb. Safari, Firefox və fiziki mobil cihazlar ayrıca sınanmayıb. İctimai yerləşdirmə aparılmayıb.
