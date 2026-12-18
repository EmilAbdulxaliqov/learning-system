import {lesson} from '../data/lesson'
export default lesson('D2',String.raw`HTTP/3 niyə TCP gözləmir?
TCP bağlantısı|Üç protokolun axınlarını müqayisə et.
HTTP/1.1 Keep-Alive bir bağlantını təkrar istifadə edir. HTTP/2 bir TCP üstündə çox axını qarışıq daşıyır. İtən TCP seqmenti bütün həmin axınların çatdırılmasını saxlaya bilər.
TLS məxfiliyi və qarşı tərəfin kimliyinin yoxlanmasını təmin edir. HTTP/3 UDP üzərində QUIC ilə TLS 1.3 razılaşmasını birləşdirir. Müstəqil axınların sıra gözləməsi ayrılır, amma ümumi tıxac hələ təsir edir. Reverse proxy sorğunu qəbul edir, load balancer yükü nüsxələrə paylayır.
UDP>QUIC və TLS>HTTP/3>proxy
RTT 40 ms, DNS hazır|80 ms|Yeni QUIC üçün bir RTT, sorğu-cavab üçün daha biri. Emal sıfır sayılıb.
Hər sorğuda yeni transport|Qurulma vaxtı təkrarlanır.|Yenidən istifadə sayını ölç.|Transport paylaş, cavab gövdəsini oxuyub bağla.|İkinci sorğuda yeni dial olmamasını yoxla.
Eyni RTT ilə TCP və TLS 1.3 yolunu hesabla.|Soyuq, DNS hazır, erkən məlumat yoxdur → 120 ms.|İki razılaşma var.|Sorğunu da say.
HTTP/2 niyə bloklana bilər?|TCP vahid sıralı bayt axınıdır.|Paket itkisi QUIC-də kimə təsir edir?|Hər üç yolu sxemdə ayırıram.
HTTP/3 runs over QUIC. It uses independent streams.|HTTP/3 QUIC üzərində işləyir. Müstəqil axınlardan istifadə edir.
İki RTT?|80 ms|2×40.|120 ms|Artıq TCP sayılıb.
TLS nə üçündür?|Qorunan kanal|Məlumat şifrələnir.|Yük bölgüsü|Balanslayıcı edir.
UDP əlçatmazdır.|HTTP/2-yə keç|TCP işləyə bilər.|QUIC-i TCP kimi aç|HTTP/3 yolu belə deyil.
@@
T+0  QUIC Initial
T+40 HTTP/3 GET /
T+80 cavab
@@
TCP 40 + TLS 40 + HTTP 40 = 120 ms
Növbəti sorğu üçün hazır bağlantıda 40 ms kifayətdir.`)
