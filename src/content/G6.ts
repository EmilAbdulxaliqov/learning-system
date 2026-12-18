import {lesson} from '../data/lesson'
export default lesson('G6',String.raw`Ən böyük sikkəni götürmək niyə uduzur?
Rekursiya|Alt məsələləri təkrar istifadə et.
Greedy hər addımda yerli ən yaxşı variantı seçir. 1,3,4 ilə 6 üçün 4+1+1 seçir. Backtracking seçimdən geri dönüb 3+3 yolunu da yoxlayır.
Recursion funksiyanın özünü çağırmasıdır. Memoization yuxarıdan hesablanan nəticəni yadda saxlayır. Tabulation aşağıdan cədvəl qurur. Dinamik proqramlaşdırmada d[x]=1+min d[x−c]. Sadə ağac ən çox O(3ⁿ) vaxt, O(n) yığın tutur. Cədvəl k sikkə ilə O(nk) vaxt, O(n) yer istəyir.
6>4+1+1>3+3>2 sikkə|6 vahid üçün 1, 3 və 4 qiymətli sikkələrdən istənilən sayda istifadə edə bilərsən.|Ən böyük uyğun sikkə 4-dür. Qalıq 2 olduğuna görə daha iki sikkə lazım gəlir.|3 seçsən qalıq 3-dür. Bu məbləği tək sikkə ilə düzəltmək olur.|0-dan 6-ya minimumların cədvəli [0,1,2,1,1,2,2] alınır. Son xana cavabdır.
6|2|Sıfır məbləğə sıfır sikkə lazımdır. Son sikkənin bütün variantları yoxlanır.
Həmişə 4-dən başla|3 sikkə işlənir.|6 üçün bütün yolları müqayisə et.|Minimumları cədvəldə saxla.|0→0 və 6→2.
Aşağıdan minimum say tap.|0≤n≤1000, 1,3,4 → 6 üçün 2. Hər məbləğ mümkündür.|d[0]=0.|Məbləğdən böyük sikkəni keç.
Niyə cədvəl sürətlidir?|Eyni məbləği bir dəfə hesablayır.|1 sikkəsi olmasa necə? |6 üçün 7 cədvəl xanasını doldururam.
Greedy can miss a better choice. I reuse smaller results.|Acgöz seçim daha yaxşı variantı qaçıra bilər. Kiçik nəticələri yenidən istifadə edirəm.
Greedy neçə seçir?|3|4+1+1.|2|Optimal həlldir.
Baza niyə sıfırdır?|Pul lazım deyil.|Boş seçim yetər.|Bir sikkə lazımdır.|Məbləğ sıfırdır.
Yığın limiti azdır.|Tabulation|Dövr istifadə edir.|Dərin rekursiya|Yığın böyüyür.
@@
package main

import (
	"fmt"
)

func f(n int) int {
	if n == 0 {
		return 0
	}
	b := n
	for _, c := range []int{1, 3, 4} {
		if c <= n {
			b = min(b, 1+f(n-c))
		}
	}
	return b
}
func main() { fmt.Println(f(6)) }
@@
package main

import (
	"fmt"
)

func main() {
	n := 6
	d := make([]int, n+1)
	for x := 1; x <= n; x++ {
		d[x] = x
		for _, c := range []int{1, 3, 4} {
			if x >= c {
				d[x] = min(d[x], 1+d[x-c])
			}
		}
	}
	fmt.Println(d[n])
}`)
