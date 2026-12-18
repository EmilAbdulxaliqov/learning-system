import {lesson} from '../data/lesson'
export default lesson('C2',String.raw`Son sifarişi necə səhifələyim?
JOIN|Sabit kursor seç.
CTE adlandırılmış ara sorğudur. Window function sətrləri itirmədən qrup daxilində hesab aparır. row_number hər müştəriyə ayrıca sıra verir.
EXISTS uyğunluğun varlığını sınayır. LATERAL sol sətrin ID-si ilə ən son qeydi seçə bilər. Recursive CTE başlanğıc və genişlənmə hissələrindən qurulur. UNION ALL təkrarları saxlayır, dövrə düşməmək üçün dayanma şərti yaz. Keyset pagination son açardan sonra davam edir.
üç sətir>müştəri qrupu>azalan sıra>ilk sətirlər|Girişdə (1,4), (1,7) və (2,3) cütləri var.|PARTITION BY uid ilə sıra nömrəsi hər müştəri üçün yenidən başlayır.|ORDER BY id DESC birinci qrupda 7-yə 1, 4-ə 2 nömrəsini verir.|Xarici sorğu rn=1 saxlayır. Nəticədə birinci müştəri üçün 7, ikinci üçün 3 qalır.
(1,4),(1,7),(2,3)|1 7 / 2 3|Hər qrupda ən böyük ID birincidir.
ORDER BY ts LIMIT 2|Bərabər vaxtda sıra dəyişir.|Eyni tarixli sətrləri yoxla.|(ts,id) ilə sırala.|Səhifələr arasında ID təkrarlanmasın.
1–5 yarat, 2-dən sonra iki elementi gətir.|3,4. 5-dən sonra boş.|WITH RECURSIVE yaz.|n<5 ilə dayan.
Niyə OFFSET əvəzinə kursor?|Böyük başlanğıcı ötürmək xərci azalır.|Sıralama açarı dəyişsə nə olar?|İki səhifəni təkrarsız alıram.
A cursor remembers the last key. A unique order prevents ties.|Kursor son açarı saxlayır. Unikal sıra bərabərliyi aradan qaldırır.
1 üçün son ID?|7|Azalan sıra.|4|Köhnədir.
UNION ALL nə saxlayır?|Təkrarları|Ayırmır.|Yalnız unikalları|Bu UNION-dur.
Sadəcə varlıq?|EXISTS|Uyğunluq yetər.|Tam say|Əlavə işdir.
@@
WITH o(uid,id) AS (VALUES(1,4),(1,7),(2,3)),
r AS (SELECT *,row_number() OVER(PARTITION BY uid ORDER BY id DESC) rn FROM o)
SELECT uid,id FROM r WHERE rn=1 ORDER BY uid;
@@
WITH RECURSIVE seq(n) AS (
VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<5)
SELECT n FROM seq WHERE n>2 ORDER BY n LIMIT 2;`)
