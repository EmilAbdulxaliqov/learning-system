import {lesson} from '../data/lesson'
export default lesson('C6',String.raw`Sürətli sorğu niyə servisi yavaşıdır?
İndeks|Planda loops və rows-u birlikdə oxu.
EXPLAIN təxmin edir. ANALYZE sorğunu həqiqətən icra edir. UPDATE və DELETE ilə istehsal məlumatında işlətmə. BUFFERS yaddaşdan tapılan və oxunan blokları ayırır.
Cost millisaniyə deyil. Actual rows hər icranın orta nəticəsidir. rows=4 və loops=20 təxminən 80 sətir verir. Seq scan ardıcıl, index scan açarla oxuyur. Nested loop iç tərəfi təkrarlayır, hash join cədvəl qurur, merge join sıralı axınları birləşdirir. Köhnə statistika seçimi poza bilər. N+1 çox kiçik sorğu ilə bağlantı hovuzunu doldurur.
plan>scan>filtr>nəticə|Planlayıcı statistikaya görə neçə sətrin keçəcəyini təxmin edir. Cost nisbi qiymətdir.|Kiçik cədvəldə tam oxu daha ucuz ola bilər. İndeksin mövcudluğu onun istifadəsini tələb etmir.|id=3 şərti 20 sətirdən birini saxlayır. Tam oxu olsa digər 19 sətir filtrdə çıxır.|EXPLAIN ANALYZE nəticəsində faktiki rows və loops dəyərlərinə bax. Ümumi işi təxmin etmək üçün onları vur.
1–20, id 3|Bir sətir. Vaxt və plan mühitdən asılıdır.|ANALYZE statistikanı yeniləyir. Son əmrdəki ANALYZE isə SELECT-i icra edir.
for user in users: fetchOrders(user)|100 istifadəçiyə 101 sorğu.|Bir sorğunun müddəti əvəzinə çağırış sayını ölç.|ID-ləri toplu ötür.|100 istifadəçi üçün 2 sorğu həddini yoxla.
İki istifadəçinin sifariş sayını bir sorğuda gətir.|1,1,2 → 1:2 və 2:1. 3 daxil deyil.|ANY və massiv.|Nəticələri qrupla.
Səhv təxminə necə baxırsan?|Təxmini və faktiki sətir sayını müqayisə edirəm.|Pool gözləməsini necə ayırarsan?|4×20 ilə ümumi işi hesablayıram.
I check actual rows and loops. Many small queries can add up.|Faktiki sətirlərə və təkrarlara baxıram. Çox kiçik sorğunun xərci toplanır.
4 sətir 20 dəfə?|80|Orta say vurulur.|24|Toplama düzgün deyil.
Niyə ANALYZE risklidir?|Əmri icra edir.|Yazı təsir edir.|Yalnız plan çəkir.|Bu sadə EXPLAIN-dir.
Kiçik cədvəl?|Seq scan mümkün seçimdir.|Tam oxu ucuz ola bilər.|İndeks məcburidir.|Plan xərcə baxır.
@@
CREATE TABLE sample AS SELECT generate_series(1,20) id;
ANALYZE sample;
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM sample WHERE id=3;
@@
WITH orders(uid) AS (VALUES (1),(1),(2),(3))
SELECT uid,count(*) FROM orders WHERE uid=ANY(ARRAY[1,2]) GROUP BY uid ORDER BY uid;`)
