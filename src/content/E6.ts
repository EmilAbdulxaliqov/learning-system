import {lesson} from '../data/lesson'
export default lesson('E6',String.raw`Lider dayananda jurnal necə qorunur?
Quorum|Razılaşma ilə atomik təsdiqi ayır.
Raft-da izləyici liderdən xəbər almayanda seçki başlada bilər. Namizəd yeni term (seçki dövrü) götürür. Hər üzv bir dövrdə ən çox bir səs verir.
Lider replicated log yazılarını çoxaldır. Cari term yazısı əksəriyyətə çatanda təsdiqlənə bilər. Səs verən namizəd jurnalının kifayət qədər yeni olmasını yoxlayır. 2PC müxtəlif iştirakçıların hazırlaşma və son qərarla eyni tranzaksiyanı bitirməsidir, koordinator itəndə bloklana bilər. Batch gecə toplu emaldır. Stream davamlı axındır. CDC bazadakı dəyişikliyi hadisə kimi çıxarır, eyni sifarişi eyni bölmədə versiya ilə sırala.
seçki>3 səs>jurnal>commit|Seçki vaxtı bitmiş üzv dövrü artırır. Hər üzv bir dövrdə ən çox bir namizədə səs verir.|Beş üzvdən üçü uyğun jurnalı olan namizədə səs verərsə lider seçilir.|Lider cari dövrün yeni qeydini jurnala əlavə edib replikalara ötürür.|Lider daxil üç üzv qeydi davamlı saxladıqda çoxluq yaranır. Seçki səsi və jurnal təsdiqi ayrı addımlardır.
5 üzv, lider və iki replika|3 təsdiq|Cari dövr üçün əksəriyyət 3-dür. İki əlavə gec cavab gözlənmir.
Yalnız lider yazdı → uğur|Yeni lider yazını görmür.|Təsdiq indeksinə bax.|Cari dövr üçün çoxluğu gözlə.|Tək nüsxəni itir.
7 üzvün dayanma həddini tap.|Sabit dəst → 3. Üzvlər əlaqəlidir.|4 səs lazımdır.|7-dən çıx.
Raft 2PC-ni əvəz edirmi?|Eyni jurnalın razılaşdırılması iştirakçıların atomik öhdəliyindən fərqlidir.|CDC təkrar gəlsə necə?|5 və 7 üçün çoxluğu sayıram.
A leader needs a majority. The log keeps operations in order.|Liderə çoxluq lazımdır. Jurnal əməliyyatların sırasını saxlayır.
5 üzvün çoxluğu?|3|Yarıdan çox.|2|Azlıqdır.
Niyə term?|Köhnə lideri ayırır.|Dövr artır.|Vaxt ölçür.|Saat deyil.
Bir sifarişin axını?|Sifariş açarı|Eyni bölmə.|Təsadüfi bölgü|Sıra itə bilər.
@@
A lider → B ✓ C ✓ D gec E gec
A+B+C = 3 → cari term yazısı təsdiqlənir
@@
floor(7/2)+1=4
7−4=3 üzv dayana bilər. Dörd dayanarsa yeni qərar yoxdur.`)
