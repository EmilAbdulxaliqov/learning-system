import {lesson} from '../data/lesson'
export default lesson('F2',String.raw`Redis dayananda baza niyə doldu?
RPS|Keş itkisini yükə çevir.
Cache-aside üsulunda tətbiq əvvəl keşə baxır. Miss zamanı bazadan oxuyur və nəticəni vaxt həddi (TTL) ilə saxlayır. Hit rate keşdə tapılan paydır.
Invalidation köhnə dəyəri silir. Paralel gecikmiş oxu onu geri yaza bilər. Versiya nəzarəti kömək edir. Stampede eyni açar bitəndə çox sorğunun bazaya axmasıdır. Eyni açarın sorğularını birləşdirmək və TTL-ə kiçik təsadüfi fərq vermək kömək edir.
1000 sorğu>950 hit>50 miss>DB|Saniyədə gələn 1000 sorğunun hamısı əvvəlcə keşə baxır.|95% uğurlu oxu 950 cavabın bazaya getmədən qaytarılması deməkdir.|Qalan 50 sorğu bazadan oxuyur. Eyni açar üçün paralel oxuları birləşdirmək olar.|Keş dayananda bütün sorğular bazaya yönəlsə yük 20 dəfə artar. Limit və vaxt həddi qur.
1000 RPS, hit 95%|50 DB oxusu/s|Redis olmayanda hamısı keçsə 1000/50=20 dəfə yük yaranır.
Hər açar 12:00-da bitir|Eyni anda pik.|Miss qrafikini saniyəlik yoxla.|Bitmə anlarını yay.|Eyni anda 100 soyuq oxu sına.
Baza 200 RPS götürür. Minimal hit payını tap.|1000 RPS → 80%. Başqa yük yoxdur.|Miss 200-dən çox olmasın.|1 − 200/1000.
Köhnə nəticəyə nə vaxt icazə verərsən?|Kataloq üçün qısa müddət ola bilər, son bilet qərarı DB-dən gəlməlidir.|Redis xətasında bütün trafiki ötürərsən?|Üç hit faizi üçün DB yükünü tapıram.
A cache reduces reads. I limit traffic when the cache fails.|Keş oxuları azaldır. Keş sıradan çıxanda trafiki məhdudlaşdırıram.
95% hit?|50 miss|5 faiz qalır.|950 miss|Tapılan saydır.
TTL niyə kifayət etmir?|Bitənədək köhnədir.|Yazı arada baş verir.|DB yenilənmir.|Keş DB yazısını idarə etmir.
Eyni açara 100 sorğu?|Bir oxuda birləşdir|Yük azalır.|100 retry|Yük çoxalır.
@@
DB = 1000 × (1 − 0,95) = 50 RPS
Nasazlıq → 1000 RPS
@@
1000 × (1 − h) ≤ 200
h ≥ 0,8
Sərhəddə ehtiyat yoxdur. Keşsiz halda qəbul sürətini azalt.`)
