import {lesson} from '../data/lesson'
export default lesson('D3',String.raw`Bildiriş üçün WebSocket lazımdırmı?
HTTP|Axının istiqamətini seç.
REST resurs sorğuları ilə işləyir. SSE bir HTTP bağlantısında serverdən mətn hadisələri ötürür. WebSocket hər iki istiqamətdə mesaj daşıyır.
gRPC xidmət metodlarını müqavilə ilə təsvir edir, Protobuf strukturlaşdırılmış ikili məlumatdır. Daxili axın üçün uyğundur. Brauzerdə uyğun vasitəçi tələb oluna bilər. SSE üçün son hadisə ID-sini saxla və proxy buferini nəzərə al.
hadisə>ID>axın>brauzer|Yeni sifariş yarandı. Brauzer yalnız bu istiqamətdə bildiriş alacaq.|Hər hadisəyə ardıcıl ID ver. Bağlantı kəsiləndə son alınan ID-ni saxla.|SSE ilə server cavabı açıq saxlayıb yeni sətri göndərir. Proxy buferləməsini yoxla.|Brauzer yenidən qoşulanda Last-Event-ID üzrə buraxılan hadisələri qaytar. Tarixçə bitibsə tam vəziyyəti yenilə.
600 klient, hər 5 saniyə|120 sorğu/s|REST polling dəyişiklik olmasa da davam edir. SSE isə uzun bağlantı saxlayır.
Hər reconnect-də yalnız yeni hadisələr|Arada mesaj itir.|Son ID-də boşluq axtar.|Last-Event-ID ilə tarixçədən başla.|8-dən sonra 9 və 10 gəlsin.
8-ci hadisədən bərpa planı yaz.|9,10 çatmalıdır. 9 təkrar gələ bilər.|ID-ni saxla.|Emaldan sonra irəlilə.
Çat üçün nə seçərsən?|İkitərəfli axın üçün WebSocket.|Mobil əlaqə kəsilsə necə?|Dörd üsulu istiqamətə görə seçirəm.
SSE sends updates to a browser. A chat needs both directions.|SSE brauzerə yenilik göndərir. Çat iki istiqamət tələb edir.
Sorğu sürəti?|120|600/5.|3000|Vurma deyil.
Polling xərci?|Boş sorğular|Dəyişikliksiz də gedir.|Əlaqə yoxdur.|HTTP tələb edir.
Yalnız canlı xəbər?|SSE|Tək istiqamət.|Mütləq WebSocket|Əlavə mürəkkəblikdir.
@@
600 / 5 = 120 GET/s
SSE → 600 açıq axın
@@
Last-Event-ID: 8
id: 9
data: paid

id: 10
data: sent
9 yenidən gələrsə artıq tətbiq edilmiş ID-ni burax.`)
