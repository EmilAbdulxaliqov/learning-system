import {lesson} from '../data/lesson'
export default lesson('F6',String.raw`Monitorlar eyni saniyədə oyansa nə baş verər?
Yük büdcəsi|Paylanmış planlaşdırıcını ölç.
Monitoring SaaS bir neçə təşkilat üçün ölçü toplayır. Distributed scheduler iş vaxtlarını qovşaqlara bölür. Eyni anda oyanmaq pik yaradır. ID-dən sabit vaxt sürüşməsi hesabla.
Horizontal scaling əlavə işçi nüsxəsidir. Ortaq distributed cache sürət verir, amma nasazlıq sahəsini böyüdür. Circuit breaker xəta həddində yolu açır, fasilədən sonra sınaq sorğusu keçirir. SLO ölçülə bilən xidmət hədəfidir. Səbəbi ayırmaq üçün növbə yaşı, keş xətası və DB bağlantılarını tutuşdur.
planlayıcı>icarə>işçi>ölçü|60 000 monitoru 60 saniyəyə böl. Hər saniyə orta hesabla 1000 yoxlama başlayır.|İşçi müəyyən müddətə işi götürür. Müddət bitəndə ikinci işçi eyni işi götürə bilər.|Monitor ID-si ilə plan vaxtından sabit açar qur. Təkrar nəticəni həmin açarla ayır.|Saniyəlik sayla yanaşı ən köhnə gözləyən işin yaşını ölç. Say normal olsa da gecikmə arta bilər.
60 000 monitor, 60 s|1000/s|Bərabər paylanmada 60 minlik pik yumşalır. Dəqiq bərabərlik hash ilə zəmanətli deyil.
Hər nüsxə bütün siyahını götürür|İkiqat yoxlama.|Eyni monitor və vaxtı say.|Unikal iş açarı və müddətli icarə ver.|İşçini ortada dayandır.
99,9% uğur üçün xəta büdcəsini tap.|1 milyon iş → 1000. Sorğu əsasında hesabla.|0,1% qalır.|0,001-ə vur.
Breaker həmişə bağlı qala bilərmi?|Daimi nasazlıqda asılı xidməti əlavə yükləyər.|Yarıaçıq rejimi necə yoxlayarsan?|SLO büdcəsini və pik yükü tapıram.
I spread checks over time. A circuit breaker limits repeated failures.|Yoxlamaları vaxta yayıram. Qoruyucu mexanizm təkrar uğursuzluğu məhdudlaşdırır.
Orta yük?|1000/s|60000/60.|60000/s|Ani pikdir.
Niyə icarə müddətlidir?|Dayanmış işi qaytarmaq üçün|Başqası götürür.|Həmişə bir dəfə işləyir.|Təkrar mümkündür.
Asılı xidmət çöküb.|Məhdud sınaq|Yük azalır.|Daim retry|Nasazlıq artır.
@@
slot = hash(id) % 60
60000 / 60 = 1000/s
4 işçiyə orta 250/s
@@
1000000 × (1 − 0,999) = 1000
850 xəta sərf olunubsa 150 qalır.`)
