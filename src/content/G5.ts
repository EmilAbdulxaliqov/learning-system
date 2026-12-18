import {lesson} from '../data/lesson'
export default lesson('G5',String.raw`Ən az keçid həmişə ən ucuz yoldurmu?
Növbə|Çəkisiz qrafda məsafə tap.
Graph düyün və əlaqələrdir. BFS eninə gəzir, məsafə qatlarını növbə ilə açır. DFS dərinliyə gedir. İlk DFS yolu ən qısa olmaya bilər.
İstiqamətli qrafda DFS zamanı aktiv yoldakı düyünə qayıdış dövrdür. Çəkisiz qrafda BFS hər düyünü və kənarı bir dəfə emal edir, O(V+E) vaxt və O(V) əlavə yer. Tam siyahını hər məsafə üçün təkrar gəzmək O(V(V+E)) vaxtdır. Mənfi olmayan çəkilərə Dijkstra seç.
0>1 və 2>3>məsafə 2|Mənbənin məsafəsi 0-dır. Qalan düyünlər üçün hələ yol tapılmayıb.|0-dan iki qonşu tapılır. Hər ikisinin məsafəsi 1-dir və növbəyə düşürlər.|1-dən 3-ə keçəndə məsafə 2 olur. 2-dən yeni düyün çıxmır.|Yekun məsafələr [0 1 1 2] olur. Hər kənar eyni qiymətədirsə ilk tapılan məsafə ən qısadır.
0→1,2 və 1→3|2|Sadə həll məlum məsafələri kənarlara yayır.
Görüləni işarələmədən növbəyə əlavə et|Dövr bitmir.|0→1→0 yolunu izlə.|Əlavə anında işarələ.|Əlçatmaz hədəfə -1 qaytar.
0-dan məsafələri BFS ilə al.|0→1,2 və 1→3 → [0 1 1 2]. Başlanğıc mövcuddur.|-1 ilə başla.|Növbənin başından götür.
BFS niyə optimaldır?|Əvvəl bütün daha qısa yollar açılır.|İki kənar 1, bir kənar 10 olsa necə?|Növbəni dörd addımda göstərirəm.
BFS visits nodes by distance. It works for equal edge costs.|BFS düyünləri məsafə sırası ilə gəzir. Bərabər çəkilər üçün işləyir.
3-ün məsafəsi?|2|0→1→3.|3|Düyünləri saydın.
Dövr niyə dayanmır?|Təkrar əlavə|İşarə yoxdur.|Qraf kiçikdir.|Ölçü səbəb deyil.
Müxtəlif müsbət çəkilər?|Dijkstra|Cəmi nəzərə alır.|Sadə BFS|Keçid sayır.
@@
package main

import (
	"fmt"
)

func main() {
	g := [][]int{{1, 2}, {3}, {}, {}}
	d := []int{0, -1, -1, -1}
	for range g {
		for u, a := range g {
			for _, v := range a {
				if d[u] >= 0 && (d[v] < 0 || d[v] > d[u]+1) {
					d[v] = d[u] + 1
				}
			}
		}
	}
	fmt.Println(d[3])
}
@@
package main

import (
	"fmt"
)

func main() {
	g := [][]int{{1, 2}, {3}, {}, {}}
	d := []int{0, -1, -1, -1}
	q := []int{0}
	for len(q) > 0 {
		u := q[0]
		q = q[1:]
		for _, v := range g[u] {
			if d[v] < 0 {
				d[v] = d[u] + 1
				q = append(q, v)
			}
		}
	}
	fmt.Println(d)
}`)
