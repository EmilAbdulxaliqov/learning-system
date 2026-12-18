import {lesson} from '../data/lesson'
export default lesson('F4',String.raw`Son bileti iki müştəri alırsa, kim qalibdir?
Kilid və növbə|Təkrar sorğunu rəqib müştəridən ayır.
İki API nüsxəsinin ayrı kilidləri var. Yeri bir dəfə tutmaq qaydası ortaq bazada olmalıdır. Idempotency key bir əməliyyatın təkrarını tanıdan açardır.
Eyni açarın məzmun izi və cavabını yaz. Eyni açarla fərqli məzmunu rədd et. Bronla ödəniş hadisəsini transactional outbox-da birlikdə saxla. Saga ardıcıl lokal addımlardır. Ödəniş rəddində compensation yeri açır. Cavab itəndə dərhal açmaq əvəzinə provayderdə vəziyyəti tutuşdur.
sərbəst>gözləyir>ödəniş>təsdiq
1 yer, 100 ayrı sorğu|1 uğur, 99 konflikt|Şərtli UPDATE yalnız bir sətir qaytarır. İkinci API boş nəticəni 409 kimi bildirir.
SELECT free sonra INSERT|İki aktiv bron.|Eyni anda hər iki oxunu tamamla.|Aktiv yerlərə unikal indeks qur.|100 ayrı açar və bir təkrar göndər.
K1, K2, K1 üçün nəticəni hesabla.|Boş yer 7 → 201,409,201. Sonuncu eyni məzmundur.|Əvvəl əməliyyat açarını yoxla.|Yeni açar üçün bronu atomik tut.
Ödənişdən sonra proses dayanarsa nə edərsən?|Davamlı hadisəni eyni ödəniş açarı ilə təkrar emal edərəm.|Bron müddəti bitsə nə baş verər?|Üç cavaba görə bir aktiv bron sübut edirəm.
The database protects the seat. Repeated requests get the saved result.|Baza yeri qoruyur. Təkrar sorğu saxlanmış cavabı alır.
K1 təkrarında neçə bron?|1|Cavab təkrarlanır.|2|Yeni bron yoxdur.
Mutex niyə çatmır?|Proseslər ayrıdır.|Yaddaş ortaq deyil.|DB yoxdur.|Baza var.
Ödəniş vaxtı bitdi.|Statusu yoxla|Pul çıxmış ola bilər.|Dərhal yenidən çək|İkiqat ödəniş riski var.
@@
UPDATE seats SET owner = $1
WHERE id = 7 AND owner IS NULL RETURNING id
1 sətir → 201
0 sətir → 409
@@
K1 → əməliyyat sətrini tut, yeri yenilə, outbox və 201 saxla, commit
K2 → yer doludur, 409 saxla
K1 → məzmunu tutuşdur, saxlanmış 201-i qaytar
Aktiv bron sayı = 1`)
