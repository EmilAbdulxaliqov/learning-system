import {lesson} from '../data/lesson'
export default lesson('C4',String.raw`Köhnə qiymət yenilənəndən sonra hara gedir?
UPDATE|Sətir versiyası ilə bərpa jurnalını ayır.
MVCC müxtəlif oxuculara eyni sətrin fərqli versiyalarını göstərə bilir. Yeniləmə yeni versiya yaradır. Uzun snapshot köhnənin təmizlənməsini gecikdirə bilər.
Buffer cache yaddaşda səhifələri saxlayır. WAL dəyişiklik jurnalını məlumat səhifəsindən əvvəl dayanıqlı edir. Checkpoint bərpa işini azaldan sərhəddir. VACUUM artıq görünməyən versiyaların yerini təkrar istifadəyə açır. Autovacuum bunu fon prosesində edir. Adi VACUUM faylı mütləq kiçiltmir.
v1 · 100>UPDATE>v2 · 80>VACUUM
Balans 100|80|Tranzaksiya öz yazısını görür. Köhnə oxucunun nəticəsini laboratoriyada müqayisə et.
BEGIN; SELECT * FROM account; -- açıq qalır|Ölü versiyalar yığılır.|pg_stat_activity daxilində xact_start-a bax.|Tranzaksiyanı qısa saxla.|Ssenarinin sonunda açıq sessiya qalmasın.
Dəyişikliyi geri qaytar.|100 → 80 → 100. COMMIT etmə.|BEGIN istifadə et.|Son SELECT-dən əvvəl ROLLBACK et.
WAL snapshot-dırmı?|Jurnal bərpa üçündür, snapshot görünmə üçündür.|Uzun hesabat niyə təmizliyə mane olur?|Köhnə versiyanın nə vaxt lazım olduğunu deyirəm.
An update creates a new version. Old readers may still need the previous one.|Yeniləmə yeni versiya yaradır. Köhnə oxucular əvvəlkini tələb edə bilər.
Öz yazından sonra?|80|Özünə görünür.|100|Yalnız köhnə versiyanı oxumursan.
WAL niyə əvvəl yazılır?|Bərpa üçün|Səhifə gec yazıla bilər.|Filtr üçün|Axtarış indeksi deyil.
Çox ölü sətir?|Köhnə tranzaksiyaları yoxla|Təmizliyi saxlaya bilər.|Autovacuum-u söndür|Yığım artar.
@@
CREATE TABLE account(v int);
INSERT INTO account VALUES(100);
BEGIN;
UPDATE account SET v=80;
SELECT v FROM account;
COMMIT;
@@
CREATE TABLE money(v int);
INSERT INTO money VALUES(100);
BEGIN;
UPDATE money SET v=80;
ROLLBACK;
SELECT v FROM money;`)
