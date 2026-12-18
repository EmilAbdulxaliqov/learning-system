import {lesson} from '../data/lesson'
export default lesson('C3',String.raw`İndeks varsa, disk səhifəsinə niyə gedirik?
WHERE və ORDER BY|B-tree yarpağından real sətrə keçidi izlə.
Heap cədvəl sətrlərini saxlayan səhifələr toplusudur. Tuple bir sətir versiyasıdır. TID onun səhifə və yuva ünvanıdır. B-tree yarpağındakı açar həmin ünvana aparır.
Composite index bir neçə açarı sıralayır. Əvvəl bərabərlik, sonra interval axtarışı əlverişlidir. Partial index yalnız şərtə düşənləri saxlayır. INCLUDE əlavə sütunu yarpağa qoyur. Yer bitəndə page split səhifəni bölür. Index-only scan üçün bütün sütunlar indeksdən alınmalı, heap oxusunu buraxmaq üçün visibility map səhifəni hamıya görünən göstərməlidir.
kök>yarpaq>TID>heap
Şirkət 7|b|Filtr aktiv sətri seçir. Kiçik cədvəldə planlayıcı ardıcıl oxunu seçə bilər.
CREATE INDEX ix ON t(active)|Plan dəyişmir.|Əksəriyyət aktivdirsə seçicilik zəifdir. EXPLAIN ilə bax.|Tez-tez verilən filtrə uyğun indeks qur.|Fərqli paylanmalarda planı müqayisə et.
Son iki sifarişi indekslə dəstəklə.|Şirkət 3, ID 1,2,3 → 3,2. Başqa şirkət qarışmasın.|İlk açar şirkətdir.|İkinci açarı azalan sırala.
INCLUDE yazını bahalaşdırırmı?|Bəli, yarpaq böyüyür və yenilənir.|Yeni dəyişən səhifədə Heap Fetches niyə arta bilər?|Kökdən iki yarpağa marşrut çəkirəm.
The index points to a row version. Visibility may require a heap check.|İndeks sətir versiyasına aparır. Görünmə heap yoxlaması tələb edə bilər.
7-də aktiv ad?|b|true olan budur.|a|Aktiv deyil.
Niyə heap oxunur?|Görünmə naməlumdur.|Xəritə zəmanət vermir.|INCLUDE sıralayır.|Əlavə yük açar deyil.
Yalnız aktivlər axtarılır, azdır.|Qismən indeks|Az giriş saxlayır.|Bütün sütunları əlavə et|Yazı xərci artır.
@@
CREATE TABLE t(org int,id int,name text,active boolean);
INSERT INTO t VALUES(7,1,'a',false),(7,2,'b',true);
CREATE INDEX ix ON t(org,id) INCLUDE(name) WHERE active;
SELECT name FROM t WHERE org=7 AND active ORDER BY id;
@@
CREATE TABLE sale(org int,id int);
INSERT INTO sale VALUES(3,1),(3,2),(3,3),(4,5);
CREATE INDEX recent ON sale(org,id DESC);
SELECT id FROM sale WHERE org=3 ORDER BY id DESC LIMIT 2;`)
