import {lesson} from '../data/lesson'
export default lesson('E2',String.raw`Sürətli yazının oxu xərci nədir?
B-tree|Yazı və oxu artımını ölç.
LSM-tree yazıları əvvəl yaddaşdakı sıralı MemTable-da toplayır. Dayanıqlılıq üçün jurnal saxlanır. Dolan hissə dəyişməz sıralı SSTable faylına çevrilir.
Compaction faylları birləşdirir, köhnə versiyaları qaydalara görə silir. Read amplification bir sorğuya əlavə oxular, write amplification bir məntiqi yazıya fiziki yazılardır. Bloom filter yox cavabında faylı ötürür, bəlkə cavabı yoxlanır. B-tree nöqtə oxularında az struktur gəzir, səhifə yeniləməsi bahalaşa bilər.
WAL>MemTable>SSTable>compaction|Dəyişiklik ardıcıl jurnala əlavə olunur. Təsdiqdən əvvəl diskə yazılma tələbi davamlılıq rejimindən asılıdır.|Açarın son dəyəri yaddaşdakı sıralı cədvələ düşür.|Cədvəl böyüyəndə diskə dəyişməz sıralı fayl yazılır. Oxu bir neçə faylı yoxlaya bilər.|Fayllar birləşəndə bəzi baytlar yenidən yazılır. 10 MB giriş üçün 30 MB yazı üçqat xərcdir.
10 MB giriş, 30 MB disk yazısı|3 qat|Jurnal və birləşmə eyni baytı yenidən yaza bilər.
Bloom müsbətdirsə açar var|Yanlış nəticə.|Faylda açarı axtar.|Müsbəti namizəd say.|Olmayan açarı da yoxla.
4 fayldan 3-ü yox deyir. Oxu sayını tap.|Keşsiz, bir fayla bir oxu → 1. Fayl sırası sabitdir.|Mənfiləri çıx.|Müsbəti yoxla.
Compaction niyə vacibdir?|Oxu üçün fayl sayı azalır, fon yazısı artır.|Disk dolanda nə dəyişər?|Artım əmsalını hesablayıram.
Writes are batched. Merging files uses extra disk bandwidth.|Yazılar qruplaşır. Birləşmə əlavə disk sürəti tələb edir.
30/10?|3|Fiziki bölünsün məntiqi.|20|Bu fərqdir.
Müsbət niyə yetmir?|Yalançı müsbət var.|Filtr ehtimallıdır.|Fayl silinib.|Bu şərt yoxdur.
Çox fayl?|Birləşdir|Oxu azalır.|Heç vaxt birləşdirmə|Axtarış artır.
@@
10 MB müştəri yazısı → 10 MB jurnal
10 MB fayl + 10 MB birləşmə → 30 MB cəmi
@@
S1 yox, S2 bəlkə, S3 yox, S4 yox
S2 daxilində açarı yoxla → 1 fayl oxusu`)
