import {lesson} from '../data/lesson'
export default lesson('G2',String.raw`Hər intervalı yenidən toplamaq lazımdırmı?
Massiv|Sabit pəncərənin cəmini yenilə.
Sliding window sürüşən pəncərədir. Bir addımda soldakı çıxır, sağdakı daxil olur. Hər dəfə k ədədi toplamaq O(nk), bir cəmi yeniləmək O(n) vaxt və O(1) əlavə yerdir.
Prefix sum başlanğıcdan cəmləri saxlayır. [l,r) üçün P[r]−P[l] kifayətdir. Two pointers üsulunda iki sərhəd monoton gedə bilər. Sətirdə təkrarsız hissə üçün hash map son rune mövqeyini, set mövcudluğu saxlayır. Bayt indeksini rune ilə qarışdırma.
2+1>1+5>5+1>maksimum 6|İlk iki elementin cəmi 3-dür. Həm cari, həm də ən böyük cəmi 3 götür.|Pəncərə bir addım sağa gedir. 2-ni çıx, 5-i əlavə et. Yeni cəm 6-dır.|1-i çıxarıb 1 əlavə et. Yeni pəncərə fərqlidir, cəm yenə 6-dır.|Maksimum 6 qalır. Bütün ədədlər mənfi olsa başlanğıc maksimumu sıfır götürmək səhv olar.
2,1,5,1 və k=2|6|Sadə üsul hər pəncərəni ayrıca toplayır.
best := 0|Mənfi girişdə saxta 0.|[-4,-2] ilə yoxla.|İlk tam cəmlə başla.|k=n, k=1 və mənfi halı yoxla.
Ən böyük k-lıq cəmi bir keçiddə tap.|1≤k≤n. [-4,-2],1 → -2. Cəm int-ə sığır.|İlk k-nı topla.|a[i-k] çıxır, a[i] girir.
Nə vaxt prefix sum seçirsən?|Sabit massivdə çox fərqli aralıq sorğusu olanda.|Yeniləmə çox olsa necə?|Hər pəncərəni iki əməllə sürüşdürürəm.
I keep the window sum. I remove one value and add the next.|Pəncərə cəmini saxlayıram. Bir dəyəri çıxarıb növbətini əlavə edirəm.
[1,5] cəmi?|6|1+5.|5|İlk dəyər unudulub.
Niyə xəttidir?|Hər addım sabitdir.|İki əməl.|k həmişə 1-dir.|k dəyişə bilər.
Çox aralıq?|Prefiks|Sorğu O(1).|Hər dəfə topla|O(n) ola bilər.
@@
package main

import (
	"fmt"
)

func main() {
	a := []int{2, 1, 5, 1}
	k := 2
	b := a[0] + a[1]
	for i := 0; i+k <= len(a); i++ {
		s := 0
		for _, x := range a[i : i+k] {
			s += x
		}
		b = max(b, s)
	}
	fmt.Println(b)
}
@@
package main

import (
	"fmt"
)

func best(a []int, k int) int {
	s := 0
	for _, x := range a[:k] {
		s += x
	}
	b := s
	for i := k; i < len(a); i++ {
		s += a[i] - a[i-k]
		b = max(b, s)
	}
	return b
}
func main() { fmt.Println(best([]int{-4, -2}, 1)) }`)
