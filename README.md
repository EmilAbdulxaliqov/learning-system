# Go Backend Akademiyası

Frontend və full-stack təcrübəsi olan proqramçı üçün Azərbaycan dilində fərdi tədris aləti. 10 həftəlik plan Go yaddaş modelindən müsahibəyə və monitorinq layihəsinə qədər 8 modulu birləşdirir.

İlk açılışda **append-dən sonra niyə digər slice da dəyişdi?** dərsində nəticəni təxmin et. Addımları izlə, sonra tutumu məhdudlaşdır və eyni ssenarini yenidən yoxla.

## Lokal quraşdırma

Node.js 22.12+ (22.x) və ya 24.x, npm və Git kifayətdir. Qlobal Angular CLI quraşdırmağa ehtiyac yoxdur.

```sh
git clone https://github.com/EmilAbdulxaliqov/learning-system.git
cd learning-system
npm ci
npm start
```

[İlk dərsi aç](http://127.0.0.1:4200/#/lesson/A1) və ya [bu günün planına bax](http://127.0.0.1:4200/#/today). Tətbiq yalnız lokal interfeysdə başlayır. Başqa port üçün `npm start -- --port 4301` işlət.

Dərslər ayrıca hissələr kimi yüklənir. Şriftlər, ikonlar və nümunələr paketdədir. API açarı və hesab tələb olunmur. Xarici mənbə keçidlərini açmaq və ilk dəfə asılılıqları yükləmək üçün internet lazımdır.

## İstifadə

- **48 dərs** üzrə hər dəfə 3 izahlı sual, səhv təhlili, praktika, iki ipucu, gizli həll və ingiliscə müsahibə cavabı var. P0 əsas yol, P1 dərinləşmə, P2 əlavə oxudur.
- **12 laboratoriyada** parametrlərdən hesablanan vəziyyətləri irəli və geri izləmək mümkündür. Brauzer Go və SQL kodunu icra etmir. Nümunəni yükləyib lokal yoxla.
- **Planım** bölməsində başlanğıc tarixini seç. 10 suallıq diaqnostika könüllüdür. **Bu gün** bölməsində 30, 60 və 90 dəqiqəlik bölgü var. Yarımçıq tapşırıqlar növbəti günün planına keçir. Tarix Bakı vaxtına görə hesablanır.
- **Mənimsədim** statusu üçün ən azı 2 doğru cavab və praktikanın təsdiqi lazımdır. Oxuma ayrıca qeydə alınır. Səhv suala düzgün cavab verdikcə növbəti təkrar 1, 3, 7 və 14 gün sonraya düşür. Müsahibədə öz cavabını meyarla müqayisə edirsən.
- **Ctrl K** və **⌘ K** axtarışı seçir. **Esc** açılan menyunu, dialoqu və ya tam ekranı bağlayır.
- **Ayarlar** bölməsində JSON ixracı, təsdiqli idxal, əvvəlki nüsxəyə dönüş, sıfırlama və hərəkəti azaltma var. Məlumat `localStorage` daxilində `akademiya-v1` açarı ilə saxlanır. Brauzer, domen və ya port dəyişdikdə əvvəlcə JSON ixrac et. Qeydlər və müsahibə cavabları da fayla daxildir.

## Qurma və testlər

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

İstehsal faylları `dist/academy/browser` daxilində yaranır. Lokal yoxlama üçün aşağıdakı əmri işlət və [4201 portunu aç](http://127.0.0.1:4201/).

```sh
python3 -m http.server 4201 --bind 127.0.0.1 --directory dist/academy/browser
```

İstəyə görə başqa terminalda brauzer sınaqlarını işə sal. Python 3.10+ və Playwright istifadə olunur.

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install playwright
python -m playwright install chromium
python scripts/browser.py 4201
```

Mövcud Chromium üçün `CHROMIUM=/usr/bin/chromium python scripts/browser.py 4201` işlətmək olar.

## Go, SQL və monitorinq praktikası

`scripts/samples.py` yalnız repodakı etibar etdiyin nümunələr üçün nəzərdə tutulub. Go 1.23+ ilə kodu müvəqqəti qovluqda formatlayır və işlədir. `--sql` əlavə olunanda Docker daxilində şəbəkəsi bağlı birdəfəlik PostgreSQL 17 konteyneri yaradır və hər SQL bloku üçün ayrıca baza açır.

```sh
python3 scripts/samples.py
python3 scripts/samples.py --sql
cd public/project
go test -v ./...
go test -race ./...
go test -run TestCapacity -bench BenchmarkLocal -benchmem
```

[8 mərhələli layihənin təlimatı](public/project/README.md) və [yüklənən arxiv](public/monitor.zip) eyni həlləri ehtiva edir. HTTP hissəsi lokal `httptest` serveri və sintetik hadisələrlə işləyir. SQL məşqi ayrıdır. Go kodunu işlədən açıq xidmət yoxdur. Arxivi yeniləmək üçün `public` qovluğunda `zip -qr monitor.zip project` işlət.

## Kodun quruluşu

| Fayl | Məqsəd |
|---|---|
| `src/main.ts`, `src/app.html`, `src/styles.scss` | Angular standalone tətbiqi, naviqasiya, dərs və görünüş |
| `src/content/*.ts` | Ayrı yüklənən 48 dərsin məzmunu |
| `src/data/catalog.ts`, `src/data/lesson.ts` | ID, mövzu, əlaqəli dərslər, məzmunun oxunması və mənbələr |
| `src/sim.ts`, `src/engines.ts`, `src/lab.*` | Simulyasiyaların vəziyyəti, idarəetmə və diaqramlar |
| `src/data/plan.ts`, `src/workspace.*` | Plan, lüğət, müsahibə, diaqnostika və layihə |
| `src/store.ts` | İrəliləyiş, tarixlər, təkrar və idxal yoxlamaları |
| `scripts/check.ts` | Məzmun, daxili keçidlər, simulyasiya və vəziyyət testləri |

## Dərs əlavə etmək

1. `src/content/A2.ts` strukturunu nümunə götür. ID və fayl adı üst-üstə düşməlidir. `String.raw` blokunda əvvəl 13 məlumat sətri, sonra ayrıca `@@` sətri ilə ayrılan nümunə və həll var.
2. İlk 10 sətirdə başlıq, ilkin bilik və məqsəd, giriş, dərin izah, dörd addım, nümunənin girişi və nəticəsi, səhv, praktika, müsahibə və ikidilli cavab gəlir. Sahələrin sırası `src/data/lesson.ts` içindədir. Sütunları `|`, addım adlarını `>` ilə ayır. Laboratoriyası olmayan dərsdə addım adlarından sonra dörd ayrıca izah yaz.
3. Son üç sətirdə sualı və cavab-izah cütlərini ver. İlk cüt doğru cavabdır. Ekrandakı sıra ID əsasında dəyişir. Köhnə sual ID-lərini qoruyaraq nəticə formatı dəyişirsə saxlanılmış məlumatı miqrasiya et.
4. Cari reyestr A–H modullarında altı dərsdən ibarətdir. Bu sərhədi genişləndirəndə mövcud ID-ləri dəyişmədən `catalog.ts` reyestrini, modul ağacını, `store.ts` yoxlamalarını və `scripts/check.ts` say meyarlarını birlikdə yenilə. Yeni mövzu üçün mənbə, əlaqəli keçid və plan təyin et. Laboratoriya varsa parametrlərini, addımlarını, vizualını və nəticə testlərini yaz.
5. Qurma və yoxlama əmrlərini təkrar işə sal. [İcra qeydlərini](PROGRESS.md) yenilə.
