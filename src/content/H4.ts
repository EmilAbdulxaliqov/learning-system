import {lesson} from '../data/lesson'
export default lesson('H4',String.raw`Düzgün istifadəçi niyə başqa şirkəti görməməlidir?
HTTP və SQL|Kimlik və obyekt icazəsini ayır.
Authentication kimliyi təsdiqləyir. Authorization konkret əmələ icazəni yoxlayır. Şirkət rəhbəri yalnız öz şirkətinin hesabatını görməlidir.
Tenant məlumatı yoxlanmış sessiyadan gəlir. Sorğuda id ilə yanaşı tenant_id filtrini də tətbiq et. Secret management açarların ayrıca saxlanması və dəyişdirilməsidir. Audit log kim, nə vaxt, hansı resursa müraciət edib və qərar nə olub suallarını cavablandırır. Tokeni jurnala yazma.
sessiya>şirkət>rol>qərar|Əvvəlcə sessiyadan istifadəçinin təsdiqlənmiş kimliyini al. URL-dəki ID kifayət etmir.|Sənədin B şirkətinə aid olduğunu yoxla. İstifadəçinin səlahiyyəti A ilə məhdudlaşır.|A şirkətində rəhbər rolu B şirkətində eyni səlahiyyəti vermir.|Giriş rədd edilir. Audit üçün qərarı qeyd et, məxfi açarları jurnala yazma.
A rəhbəri, B sənədi|false|Rol eyni olsa da sərhəd fərqlidir.
allow := role=="admin"|Başqa şirkətin qeydi görünür.|Eyni ID-ni iki təşkilatda sına.|Rol və şirkət uyğunluğunu birgə yoxla.|A rəhbəri B üçün rədd edilməlidir.
Oxu icazəsi ver.|A admin A → true, A viewer B → false. Boş şirkət qadağandır.|İlkin qərar rədddir.|Rolları açıq siyahı ilə seç.
Keş açarında tenant niyə olmalıdır?|Eyni ID-li iki şirkət məlumatı qarışa bilər.|Auditə hansı məlumat düşməməlidir?|Üç mənfi icazə halını sınaqdan keçirirəm.
I verify identity first. Then I check access to the object.|Əvvəl kimliyi təsdiqləyirəm. Sonra obyektə icazəni yoxlayıram.
A rəhbəri B-ni görür?|Xeyr|Sərhəd ayrıdır.|Bəli|Rol lokal hüquqdur.
Niyə sessiya?|Etibarlı kontekst|Sorğu sahəsi dəyişdirilə bilər.|Sadəcə rahatlıq|Təhlükəsizlik şərtidir.
Auditdə nə qalsın?|Resurs ID-si və qərar|Araşdırmaya yarayır.|Giriş tokeni|Sirri açır.
@@
package main

import (
	"fmt"
)

func allow(team, role, owner string) bool { return team != "" && team == owner && role == "admin" }
func main()                               { fmt.Println(allow("A", "admin", "B")) }
@@
package main

import (
	"fmt"
)

func read(team, role, owner string) bool {
	return team != "" && team == owner && (role == "admin" || role == "viewer")
}
func main() { fmt.Println(read("A", "admin", "A"), read("A", "viewer", "B")) }`)
