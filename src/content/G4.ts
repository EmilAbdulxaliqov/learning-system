import {lesson} from '../data/lesson'
export default lesson('G4',String.raw`Hər dəfə ən kiçik işi necə seçək?
Massiv|Minimumu saxlayan heap qur.
Stack son girişi, queue ilk girişi çıxarır. Linked list düyünləri istinadla bağlayır. Tree iyerarxiyadır. BST-də solda kiçik, sağda böyük açarlar saxlanır. Balans pozulsa axtarış O(n) ola bilər.
Priority queue prioritetə görə çıxarır. Min-heap valideyni uşaqlarından böyük saxlamır. Minimuma baxış O(1), əlavə və çıxarış O(log n), qurmaq O(n), saxlamaq O(n). Hər çıxarışda bütün massivi gəzmək ümumilikdə O(n²), heap ilə O(n log n) edir.
5,1,3>kök 1>çıxar>kök 3|5, 1 və 3 hələ sıralanmayıb. Minimumu tapmaq üçün sadə həll hamısına baxır.|heap.Init zamanı 1 kökə qalxır. Onun iki uşağı 5 və 3 olur.|heap.Pop kökü sonuncu elementlə dəyişir və qalan ağacın şərtini bərpa edir.|Yeni kök 3-dür. Sonrakı iki çıxarış 3 və 5 verir.
5,1,3|1 3 5|Sadə seçim qalan hissənin minimumunu tapıb sona qoyur.
heap-də ikinci element ikinci minimumdur|Yanlış seçim.|Sağ uşaq daha kiçik ola bilər.|Kökü çıxarıb bərpa et.|1,5,2 sına.
container/heap ilə artan sırada çıxar.|5,1,3 → 1,3,5. Boş heap-dən çıxarma.|Less kiçiyi seçsin.|Pop son elementi qaytarır, paketin heap.Pop funksiyası kökü ora keçirir.
Heap ilə BST fərqi?|Heap tam sıralı deyil, yalnız valideyn şərtini saxlayır.|Növbə üçün hansı ucu seçərsən?|Üç çıxarışı izləyirəm.
The root holds the minimum. Removing it restores the heap order.|Kök minimumu saxlayır. Çıxarış yığın qaydasını bərpa edir.
İlk çıxan?|1|Minimumdur.|5|İlk daxil olandır.
Niyə log n?|Hündürlük qədər yer dəyişir.|Tam ikili ağacdır.|Bütün sətrlər oxunur.|Yalnız yol dəyişir.
Geri al əmri?|Stack|Sonuncu əvvəl çıxır.|FIFO|Ən köhnəni çıxarar.
@@
package main

import (
	"fmt"
)

func main() {
	a := []int{5, 1, 3}
	for len(a) > 0 {
		j := 0
		for i, v := range a {
			if v < a[j] {
				j = i
			}
		}
		fmt.Println(a[j])
		a[j] = a[len(a)-1]
		a = a[:len(a)-1]
	}
}
@@
package main

import (
	"container/heap"
	"fmt"
)

type H []int

func (h H) Len() int           { return len(h) }
func (h H) Less(i, j int) bool { return h[i] < h[j] }
func (h H) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *H) Push(x any)        { *h = append(*h, x.(int)) }
func (h *H) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
func main() {
	h := H{5, 1, 3}
	heap.Init(&h)
	for len(h) > 0 {
		fmt.Println(heap.Pop(&h))
	}
}`)
