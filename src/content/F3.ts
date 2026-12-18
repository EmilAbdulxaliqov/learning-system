import {lesson} from '../data/lesson'
export default lesson('F3',String.raw`Eyni bildiriş iki dəfə niyə çatdı?
DB tranzaksiyası|İtən ACK ilə itən hadisəni ayır.
Queue iş növbəsidir. Consumer uğurlu emalı ACK ilə təsdiqləyir. Təsdiq itəndə broker yenidən çatdıra bilər. At-least-once təkrara, at-most-once itkiyə yol verir.
RabbitMQ marşrutlanan tapşırıq, Kafka saxlanmış jurnalın yenidən oxunması üçün əlverişlidir. Kafka consumer group daxilində sıra partition çərçivəsindədir. Retry gözləmə ilə məhdud olsun. DLQ emal edilməyən mesajları ayırır. Outbox göndəriləcək qeydi əməliyyatla birgə saxlayır, özü təkrarı silmir.
DB>outbox>broker>consumer
100 hadisə/s, 10 s fasilə|1000 gözləyir|150/s emalda xalis azalma 50/s, bərpa 20 s çəkir.
ack(); save()|Bəzən iş itir.|Təsdiqlə yazı arasında prosesi dayandır.|Emalı və ID-ni birlikdə təsdiqlə, sonra ACK ver.|E7-ni iki dəfə çatdır, bir təsir gözlə.
E7, E7 və E8 üçün emal addımları yaz.|2 təsir. ID üzrə unikallıq və atomiklik şərtdir.|Boş INSERT nəticəsinə bax.|ACK yalnız commit-dən sonra.
Exactly-once hər yan təsirə aiddirmi?|Broker zəmanəti xarici ödənişi əhatə etməyə bilər.|Uzaq API-ni necə qoruyarsan?|İki dayanma nöqtəsini modelləşdirirəm.
An event may arrive twice. I store its ID with the change.|Hadisə iki dəfə gələ bilər. ID-ni dəyişikliklə saxlayıram.
Bərpa neçə saniyədir?|20|1000/50.|10|Bu fasilədir.
Təkrar niyə gəlir?|ACK itib.|Broker uğuru bilmir.|ID eynidir.|ID səbəb deyil.
Daim xətalı mesaj?|DLQ|Araşdırmaq mümkündür.|Sonsuz retry|Növbəni tuta bilər.
@@
100 × 10 = 1000
150 − 100 = 50/s
1000 / 50 = 20 s
@@
BEGIN
INSERT INTO seen VALUES ($1) ON CONFLICT DO NOTHING RETURNING id
yalnız sətir qayıdanda balansı yenilə
COMMIT → ACK
E7 +1, E7 +0, E8 +1`)
