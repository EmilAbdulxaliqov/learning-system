import {lesson} from '../data/lesson'
export default lesson('H5',String.raw`Yeni baza üçün biznes qaydası dəyişməlidirmi?
Interface|Saxlama asılılığını sərhədə çıxar.
Modular monolith vahid prosesdə dəqiq modul sərhədləridir. DDD eyni anlayışın fərqli biznes sahələrində ayrı məna daşımasını qəbul edir. Ödəniş üçün sifariş məbləğ, anbar üçün məhsul siyahısıdır.
Port nüvənin istədiyi müqavilə, adapter xarici icradır. Dependency injection konkret icranı kənardan ötürür. Mikroservis müstəqil buraxılış verir, əvəzində şəbəkə xətası, müşahidə və paylanmış tranzaksiya xərci yaradır. Sadə funksiya da port ola bilər.
xidmət>port>adapter>yaddaş|Xidmətə qiymətlə sayı vurmaq lazımdır. Hesablama üçün saxlama texnologiyası vacib deyil.|Port qiymət qaytaran kiçik müqavilədir. Testdə bunu funksiya kimi ötürə bilərsən.|Adapter qiyməti yaddaşdan və ya bazadan alır. Xidmət hər iki halda eyni müqaviləni görür.|Test 12 qaytarır. Üç vahid üçün nəticə 36 olur. Testə ayrıca baza lazım deyil.
Qiymət 12, say 3|36|total konkret bazanı tanımır. Qiyməti parametr kimi verilən funksiya təmin edir.
total daxilində sql.Open|Test real DB istəyir.|Domenin import siyahısına bax.|Qiymət portunu çağırana ötür.|Sabit qiymət adapteri ilə 36 gözlə.
Ehtiyat kifayətdirsə satışı təsdiqlə.|Qalıq 2, tələb 3 → false. Sıfır tələb rədd edilir. Yalnız hesablama apar.|Stock interfeysi qur.|Yaddaş adapteri yaz.
Modulu nə vaxt ayırarsan?|Müstəqil miqyas və buraxılış xərci doğruldanda.|Paylaşılan cədvəl hansı riski yaradır?|DB olmadan domeni test edirəm.
A port describes a need. An adapter connects it to storage.|Port tələbi bildirir. Adapter onu saxlama qatına bağlayır.
3×12?|36|Qiymət ötürülür.|12|Say nəzərə alınmayıb.
İnyeksiya niyə rahatdır?|Adapter dəyişir.|Test təcrid olunur.|Şəbəkə silinir.|Real adapter şəbəkə işlədə bilər.
Kiçik komanda?|Modul monolit|Əməliyyat xərci azdır.|Hər funksiya servis|Lazımsız əlaqələr yaranır.
@@
package main

import (
	"fmt"
)

func total(q int, price func() int) int { return q * price() }
func main()                             { fmt.Println(total(3, func() int { return 12 })) }
@@
package main

import (
	"fmt"
)

type Stock interface{ Left() int }
type memory int

func (m memory) Left() int        { return int(m) }
func allowed(s Stock, q int) bool { return q > 0 && q <= s.Left() }
func main()                       { fmt.Println(allowed(memory(2), 3)) }`)
