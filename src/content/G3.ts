import {lesson} from '../data/lesson'
export default lesson('G3',String.raw`Təkrar açarlardan birincisini necə tapım?
Sıralı massiv|Sol sərhədi qoruyan ikili axtarış yaz.
Binary search namizədlərin yarısını atır. [lo,hi) aralığında lo-dan əvvəl bütün dəyərlər hədəfdən kiçikdir. Bərabərlikdə hi sola gəlir.
Xətti axtarış O(n), yarılama O(log n), hər ikisi O(1) əlavə yer tutur. İlk dəfə sıralamaq müqayisəli üsullarda adətən O(n log n) iş istəyir. Stable sort eyni açarlı qeydlərin ilkin sırasını saxlayır. Bir sorğu üçün sıralama baha ola bilər.
[0,4)>mid 2>[0,2)>indeks 1|[1,3,3,7] üçün lo=0, hi=4. Sağ sərhəd axtarışa daxil deyil.|İndeks 2-də 3 var. Daha solda eyni açar ola bilər, buna görə hi=2 seç.|İndeks 1-də də 3 var, hi=1. Növbəti müqayisədə 1 hədəfdən kiçikdir, lo=1 olur.|Üç müqayisədən sonra lo və hi eynidir. İndeks 1 ilk uyğun mövqedir.
1,3,3,7 və 3|1|Sadə axtarış ilk uyğunluqda dayanır.
lo = mid|İki hədd yaxınlaşanda dövr dayanmır.|[0,1) üçün mid sıfırdır.|Kiçikdirsə mid+1 götür.|Tək elementdən böyük hədəf sına.
İlk x-dən kiçik olmayan mövqeni tap.|Sıralı 1,3,3,7 və 3 → 1. Boş giriş → 0, hamısı kiçikdirsə n.|hi eksklüzivdir.|Bərabərlikdə solda axtar.
Niyə hi = len(a)?|Son daxil etmə mövqeyi n ola bilər.|Dəqiq uyğunluğu necə yoxlayarsan?|Boş və təkrar girişdə sərhədi tapıram.
I keep a half-open interval. Each step removes at least one candidate.|Yarıaçıq aralıq saxlayıram. Hər addım azı bir namizədi çıxarır.
İlk 3?|1|Sıfırdan sayılır.|2|İkincidir.
Niyə sıralama lazımdır?|Filtr monoton olmalıdır.|Yarını silirik.|Yaddaş azalır.|Yer dəyişmir.
Eyni balda əvvəlki sıra?|Sabit sıralama|Əvvəlki sıra qalır.|Təkcə ikili axtarış|Sıralamır.
@@
package main

import (
	"fmt"
)

func main() {
	a := []int{1, 3, 3, 7}
	i := 0
	for i < len(a) && a[i] < 3 {
		i++
	}
	fmt.Println(i)
}
@@
package main

import (
	"fmt"
)

func lower(a []int, x int) int {
	lo, hi := 0, len(a)
	for lo < hi {
		m := lo + (hi-lo)/2
		if a[m] < x {
			lo = m + 1
		} else {
			hi = m
		}
	}
	return lo
}
func main() { fmt.Println(lower([]int{1, 3, 3, 7}, 3)) }`)
