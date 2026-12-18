import {lesson} from '../data/lesson'
export default lesson('E5',String.raw`Şəbəkə bölünəndə iki lider necə yaranır?
Replikasiya|Köhnə sahibin yazısını rədd et.
Partial failure bir tərəfin dayanıb qalanlarının işləməsidir. Cavab yoxdursa, uzaq maşının öldüyünü bilmirsən. Vaxt fərqi səbəbilə yerli saatla qalib seçmək köhnə yazını üstün tuta bilər.
CAP bölünmə zamanı hər sorğunu uğurla cavablamaqla linearizability arasında seçimdir. Xəttiləşmə real vaxt sırasına hörmət edir. Serializability tranzaksiyaları hansısa ardıcıl tarixçəyə uyğunlaşdırır. Eventual consistency yeni yazılar dayananda yaxınlaşma gözləyir. Split-brain iki tərəfin özünü lider bilməsidir.
A · 7>əlaqə kəsilir>B · 8>A rədd|A qovşağı 7 nömrəli icarəni alır və işi hazırlayır.|A cavab vermir. Digər tərəf onun dayanması ilə şəbəkə nasazlığını ayırd edə bilmir.|B daha yeni 8 nömrəsi ilə yazır. Saxlama qatı 8-i yazı ilə birlikdə saxlayır.|A gecikmiş 7 ilə qayıdır. Yoxlama yazı ilə atomik olduğundan 7 rədd edilir.
Tokenlər 7,8,7|Son yazı rədd|Fencing token artan səlahiyyət nömrəsidir. Saxlama qatı gördüyü ən böyük nömrəni yazı ilə atomik saxlayır.
if localClock < expiry: write|Köhnə proses yeni nəticəni pozur.|Fasilədən əvvəl alınmış icazəni müqayisə et.|Tokeni resursun özündə yoxla.|Gecikən 7-ni 8-dən sonra göndər.
Beş qovşaq 3 və 2-yə bölündü. Yazını yerləşdir.|Səs çoxluğu şərti ilə yalnız 3 tərəfi işləsin.|Yarıdan çox lazımdır.|Azlıqda yazını saxla.
Lease təkbaşına kifayətdirmi?|Uzun fasilədən sonra köhnə sahibi resurs rədd etməlidir.|Tokeni kim verməlidir?|3:2 bölünmədə əlçatanlıq xərcini izah edirəm.
A timeout does not prove a crash. The storage layer rejects older tokens.|Vaxtın bitməsi dayanmanı sübut etmir. Saxlama qatı köhnə nömrələri rədd edir.
8-dən sonra 7?|Rədd|Köhnədir.|Qəbul|Sahib dəyişib.
Saat niyə risklidir?|Fərqlənə bilər.|Sıra pozular.|Hər saat eynidir.|Sinxronluq tam deyil.
Son bilet?|Azlıq yazmasın|İki sahibin qarşısı alınır.|Hər iki tərəf yazsın|İkiqat satış ola bilər.
@@
highest = 0
7 → qəbul, highest = 7
8 → qəbul, highest = 8
7 → rədd
@@
floor(5/2)+1 = 3
3 tərəfi → yazı, 2 tərəfi → müvəqqəti 503
Azlıq əlçatanlığı itirir.`)
