import {lesson} from '../data/lesson'
export default lesson('D1',String.raw`Bir sorğu üçün neçə gediş-gəliş lazımdır?
Klient və server|Bağlantı vaxtını tətbiq müddətindən ayır.
DNS adı IP ünvanına çevirir. Port xidməti, socket isə sistemdə əlaqə ucunu göstərir. TCP bağlantısı SYN, SYN-ACK və ACK ilə qurulur.
TCP itən baytları yenidən göndərə bilər. UDP datagram üçün sıra və çatma zəmanəti vermir. Timeout gözləmə həddidir. Latency bir cavabın gecikməsi, throughput vaxt vahidində görülən işdir. 100 ms-də 10 paralel cavab nəzəri 100 cavab/s deməkdir.
DNS>TCP>TLS>HTTP
RTT 30 ms, 4 mərhələ, emal 15 ms|135 ms|RTT gediş-gəlişdir. Sadə modeldə hər şəbəkə addımı bir RTT tutur. Paket itkisi yoxdur.
timeout = 30ms|Bağlantı bitmədən sorğu dayanır.|DNS və handshake vaxtlarını ayrı ölç.|Ümumi büdcəyə qurulma vaxtını daxil et.|Soyuq və isti bağlantını ayrı sına.
DNS keşdədir, TCP və TLS hazırdır. Vaxtı tap.|30 ms RTT, 15 ms emal → 45 ms. İtki yoxdur.|Yalnız sorğu qalır.|Bir RTT əlavə et.
TCP timeout həmişə server xətasıdır?|Şəbəkə itkisi və növbə də səbəb ola bilər.|UDP ilə nə dəyişər?|Dörd mərhələnin vaxtını toplayıram.
DNS finds the address. TCP sets up a reliable byte stream.|DNS ünvanı tapır. TCP etibarlı bayt axını qurur.
Soyuq yol?|135 ms|4×30+15.|45 ms|Bu isti yoldur.
Təkrar ötürmə niyə var?|İtki mümkündür.|TCP axını bərpa edir.|DNS üçün|Ad artıq tapılıb.
Köhnə əlaqə işləyirsə?|Təkrar istifadə et|Qurulma vaxtı azalır.|DNS-i hər dəfə sil|Gecikmə artar.
@@
DNS 30 + TCP 30 + TLS 30 + HTTP 30
emal = 15 ms
cəmi = 4 × 30 + 15 = 135 ms
@@
DNS = TCP = TLS = 0 ms
HTTP = 30 ms
ümumi = 30 + 15 = 45 ms`)
