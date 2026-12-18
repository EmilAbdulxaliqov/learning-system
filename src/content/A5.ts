import {lesson} from '../data/lesson'
export default lesson('A5',String.raw`“ş” niyə iki yer tutur?
String|Bayt ilə kod nöqtəsini ayır.
String dəyişməz bayt ardıcıllığıdır. UTF-8-də ş iki byte (bayt), bir rune (Unicode kod nöqtəsi) tutur. Birləşən işarələrə görə bir görünən simvol bir neçə rune ola bilər.
Map açarı dəyərə bağlayır. nil map-dan oxu sıfır verir, yazı panic yaradır. Boş make edilmiş map yazı qəbul edir. Generic funksiya tip parametri alır. comparable məhdudiyyəti == üçün uyğun tip istəyir.
ş>UTF-8>2 bayt>1 rune|Ekranda bir ş hərfi görürsən. Onun Unicode kod nöqtəsi U+015F-dir.|UTF-8 kodlaşdırmasında ş üçün iki bayt yazılır. Onaltılıq qarşılığı C5 9F-dir.|len("ş") 2 qaytarır. Birinci baytı ayrıca simvol kimi göstərmək düzgün deyil.|range bir dəfə işləyir. Birləşən vurğu işarələrində bir görünən hərf bir neçə kod nöqtəsindən ibarət ola bilər.
ş|2 1|len baytları, []rune çevirməsi kod nöqtələrini sayır.
var m map[rune]int; m['ş']++|panic|m == nil yoxla.|make ilə başlat.|Boş sətri sına.
Fərqli rune sayını generic funksiya ilə tap.|şəş → 2. Boş → 0.|Set qur.|T comparable seç.
range indeksi nədir?|Sətirdə rune-un başladığı bayt mövqeyidir.|Etibarsız UTF-8 olsa necə?|şə üçün iki indeksi deyirəm.
A string holds bytes. A rune represents a code point.|Sətir bayt saxlayır. Rune kod nöqtəsini göstərir.
len("ş")?|2|UTF-8.|1|Rune sayıdır.
nil map niyə yazılmır?|Başladılmayıb.|make lazımdır.|Oxu da panic verir.|Oxu mümkündür.
Açar üçün hansı tip?|string|Müqayisə edilir.|[]byte|Slice açar olmur.
@@
package main

import (
	"fmt"
)

func main() { s := "ş"; fmt.Println(len(s), len([]rune(s))) }
@@
package main

import (
	"fmt"
)

func unique[T comparable](a []T) int {
	m := map[T]bool{}
	for _, x := range a {
		m[x] = true
	}
	return len(m)
}
func main() { fmt.Println(unique([]rune("şəş"))) }`)
