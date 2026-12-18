import {lesson} from '../data/lesson'
export default lesson('C1',String.raw`İki ödəniş bir sifarişi niyə iki dəfə saydı?
SELECT|JOIN nəticəsinin vahidini müəyyən et.
PK sətri tanıdan əsas açar, FK başqa cədvələ istinaddır. UNIQUE təkrar dəyəri məhdudlaşdırır. Normalizasiya müştərinin adını hər ödənişdə təkrarlamamağa kömək edir.
LEFT JOIN uyğunluq tapmasa sağ sütunlara NULL qoyur. COUNT(*) sətri, COUNT(p.id) məlum dəyərləri sayır. GROUP BY qruplaşdırır, HAVING qrupları süzür. İki ayrı bir-çox əlaqəni birləşdirməzdən əvvəl hərəsini ayrıca cəmlə.
2 sifariş>2 ödəniş>3 birləşmiş sətir>2 qrup|Sifarişlərin açarları 1 və 2-dir. Hər ikisi hesabatda qalmalıdır.|Hər iki ödəniş 1 nömrəli sifarişə bağlıdır.|LEFT JOIN ilk sifarişi iki dəfə göstərir. İkincinin ödəniş sütunları NULL olur.|COUNT(p.id) boş dəyəri saymır. COUNT(*) isə ikinci sifariş üçün yanlış olaraq 1 verərdi.
1 üçün iki, 2 üçün sıfır ödəniş|1 2 / 2 0|İkinci sifarişdə p.id boşdur.
SUM(o.price) FROM orders o JOIN pay p ON p.oid=o.id|Qiymət ikiqatdır.|JOIN-dən sonra 1 iki sətirdə görünür.|Əvvəl pay üzrə qruplaşdır.|Eyni qiymətli iki sifarişi də sına.
İki ödənişi olan sifarişi seç.|1,1,2 → 1. Sıfır ödəniş daxil deyil.|oid üzrə qrupla.|HAVING ilə həddi yoxla.
WHERE və HAVING fərqi?|Biri sətirləri, digəri qrupları süzür.|Sağ cədvəlin filtrini WHERE-ə qoysan nə olar?|Üç ara sətri çəkirəm.
A join can repeat a row. I count payment IDs.|Birləşmə sətri təkrarlaya bilər. Ödəniş ID-lərini sayıram.
2 üçün COUNT(*)?|1|Boş sağ tərəfli sətir var.|0|Bu COUNT(p.id)-dir.
FK nəyi qoruyur?|İstinadı|Sifariş mövcuddur.|Məbləği|Bu ayrıca şərtdir.
Ödənişsizləri saxla.|LEFT JOIN|Sol tərəf qalır.|INNER JOIN|Uyğunsuzlar çıxır.
@@
CREATE TABLE orders(id int PRIMARY KEY, ref text UNIQUE);
CREATE TABLE pay(id int PRIMARY KEY,oid int REFERENCES orders);
INSERT INTO orders VALUES (1,'a'),(2,'b');
INSERT INTO pay VALUES(8,1),(9,1);
SELECT o.id,count(p.id) FROM orders o LEFT JOIN pay p ON p.oid=o.id GROUP BY o.id ORDER BY o.id;
@@
WITH pay(oid) AS (VALUES(1),(1),(2))
SELECT oid FROM pay GROUP BY oid HAVING count(*)=2;`)
