import {lesson} from '../data/lesson'
export default lesson('F5',String.raw`Beş kiçik sistemi bir müsahibədə necə qurarsan?
RPS və keş|Tələbə görə saxlama modeli seç.
URL qısaldıcıda 7 simvolluq base62 açar üçün 62⁷ seçim var. Toqquşmada UNIQUE ilə yenidən seç. 100 sorğu/dəqiqə limitində token bucket saniyədə 100/60 icazə artırır, tutum ani sıçrayışı müəyyən edir.
Fayl saxlama üçün 1000 × 5 MB = 5 GB obyekt yaddaşı, metadata SQL-dədir. Çatda söhbət ID-si üzrə sıra nömrəsi ver, WebSocket kəsiləndə son nömrədən davam et. Bildirişdə 100 hadisə/s × 3 kanal = 300 iş/s, növbə və hadisə-kanal açarı ilə təkrarı saxla. Ayrı işçilər gecikməni azaldır, izləməni çətinləşdirir.
istək>limit>açar>yönləndir|Uzun URL üçün qısa keçid tələb edilir. Eyni müştəri 12 sorğunu birdən göndərir.|10 token qalıbsa 10 sorğunu qəbul et. Qalan ikisinə 429 qaytar.|7 simvolluq açarı təsadüfi yarat. UNIQUE konflikti baş verərsə məhdud sayda başqa açar sına.|Qısa açarla ünvanı tapıb 302 qaytar. Son ünvan dəyişə bilərsə daimi yönləndirməni ehtiyatla seç.
10 token, ani 12 sorğu|10 qəbul, 2 rədd|Atomik azalma eyni tokeni iki dəfə vermir.
GET count sonra SET count+1|Limit aşılır.|Paralel oxunu göstər.|Atomik əməliyyat seç.|12 eynizamanlı sorğunu sına.
Bildiriş növbəsinin ölçüsünü hesabla.|300 iş/s, emal 250/s, 60 s → 3000. İlkin 0.|Girişdən çıxışı çıx.|Vaxta vur.
Faylı niyə birbaşa API-dən daşımayaq?|Müvəqqəti imzalı keçid yükü azaldır. İcazə müddəti və ölçü yoxlanmalıdır.|Çat tarixçəsi necə bərpa olunur?|Beş məsələdə bir seçim və xərc göstərirəm.
I start with traffic and data size. Different services need different storage.|Trafik və həcmdən başlayıram. Xidmətlərin saxlama ehtiyacı fərqlidir.
12 ani sorğuda rədd?|2|10 icazə var.|0|Bərpa vaxtı yoxdur.
Çat sırası niyə lokaldır?|Söhbət daxilində lazımdır.|Qlobal koordinasiya azalır.|Vaxt kifayətdir.|Saat fərqlənir.
5 GB fayl?|Obyekt yaddaşı|Axın üçün uyğundur.|Proses yaddaşı|Restart-da itər.
@@
tokens=10
accepted=min(12,10)=10
429 cavabı = 12−10 = 2
@@
(300−250) × 60 = 3000 iş
Növbəni azaltmaq üçün sürət 300/s-dən çox olmalıdır.`)
