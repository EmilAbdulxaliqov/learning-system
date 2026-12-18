import {lesson} from '../data/lesson'
export default lesson('C5',String.raw`Eyni tranzaksiyada niyə iki fərqli balans oxudum?
BEGIN və UPDATE|İki izolyasiya səviyyəsində görünən versiyanı seç.
Snapshot oxu anında görünən versiyaların mənzərəsidir. PostgreSQL Read Committed rejimində hər sorğu yeni mənzərə alır. Repeatable Read ilk adi əməliyyatın mənzərəsini saxlayır.
ACID atomiklik, düzgünlük şərtləri, izolyasiya və davamlılıqdır. PostgreSQL təsdiqsiz oxuya (dirty read) imkan vermir. Təkrar oxuda dəyər dəyişə, filtrə yeni sətir qoşula bilər (phantom). Repeatable Read hər ikisini önləsə də, iki növbətçinin ayrı sətirləri söndürməsi kimi write skew qala bilər. Köhnə dəyərin üstünə yazmaq lost update yaradır. FOR UPDATE ilə kilidlə və ya WHERE version = $1 ilə optimist yoxla. Kilidlərə eyni sırada gir. Deadlock (40P01) və serializasiya xətasında (40001) bütün tranzaksiyanı məhdud sayda təkrarla.
S1 · 100>B yazır>B təsdiq edir>S2 · 80
100, çıxılan 20|80, versiya 2|Şərtli yazı köhnə versiyanı yoxlayır. İki sessiyalı oxunu yuxarıda müqayisə et.
UPDATE wallet SET balance=80|Paralel ödəniş itir.|İki müştəri eyni 100-dən hesablayıb sabit 80 yazır.|Balansı verilənlər bazasında nisbi azalt.|İki uğurlu 20-lik çıxışdan sonra 60 gözlə.
Qalıq kifayət edəndə 20 çıx.|100 → 80, 10 → dəyişiklik yoxdur. Mənfi məbləğə icazə vermə.|Şərti UPDATE-ə əlavə et.|RETURNING boşdursa uğur bildirmə.
Serializable niyə təkrar cəhd istəyir?|Paralel tarixçə ardıcıl icraya uyğun gəlməyəndə bir tranzaksiya dayandırıla bilər.|Təkrar zamanı e-poçtun iki dəfə getməsini necə önləyərsən?|İki sessiyanın ikinci SELECT nəticəsini izah edirəm.
Each statement can see a new snapshot. Repeatable Read keeps the first snapshot.|Hər sorğu yeni görüntü görə bilər. Repeatable Read ilk görüntünü saxlayır.
Sabit görüntüdə ikinci oxu?|100|İlk görünən versiyadır.|80|Yeni versiya S1-də yoxdur.
Niyə lost update baş verir?|Köhnə nəticə yazılır.|Digər dəyişiklik əvəz olunur.|WAL silinir.|Problem tətbiqin hesabındadır.
İki növbətçi invariantını necə qoruyarsan?|Serializable və retry|Ziddiyyətli tarixçə rədd edilir.|Hərəsi öz sətrini kilidləsin|Ortaq şərt yenə pozula bilər.
@@
CREATE TABLE wallet(id int PRIMARY KEY,balance int,version int);
INSERT INTO wallet VALUES(1,100,1);
BEGIN;
UPDATE wallet SET balance=balance-20,version=version+1
 WHERE id=1 AND version=1 RETURNING balance,version;
COMMIT;
@@
CREATE TABLE wallet(id int PRIMARY KEY,balance int CHECK(balance>=0));
INSERT INTO wallet VALUES (1,100),(2,10);
UPDATE wallet SET balance=balance-20 WHERE balance>=20 RETURNING id,balance;`)
