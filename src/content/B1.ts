import {lesson} from '../data/lesson'
export default lesson('B1',String.raw`Min goroutine min nüvə tələb edirmi?
Funksiya çağırışı|İcra növbəsini paralel işdən ayır.
Concurrency bir neçə işin eyni vaxt aralığında irəliləməsidir. Parallelism onların həqiqətən eyni anda icrasıdır. Tək kassir sifariş hazırlanana qədər digərini qəbul edə bilər.
Sadə G/M/P modelində G goroutine, M sistem axını, P isə Go kodunu icra etmək üçün planlaşdırma resursudur. GOMAXPROCS eyni anda Go kodu işlədən P sayını məhdudlaşdırır. CPU-bound hesablama nüvə istəyir. I/O-bound sorğu isə çox vaxt gözləyir. Kassir bənzətməsi sistem çağırışındakı axın dəyişməsini göstərmir.
G1 və G2>hazır növbə>P və M>nəticə|Mümkün bir icrada G1 əvvəlcə 2-ni, G2 isə 3-ü kvadrata yüksəldəcək.|Hazır goroutine prosessor vaxtını gözləyir. Yaradılma sırası icra sırasını təyin etmir.|M sistem axınıdır. Go kodu üçün ona P icra resursu lazımdır. Tək P ilə işlər növbələşə bilər.|Əvvəl 9, sonra 4 gəlsə də cəm 13 olur. Sıra vacibdirsə nəticəyə indeks əlavə et.
2 və 3|13|İki kvadratın gəlmə sırası dəyişə bilər. Toplama hər iki halda eynidir.
go work() və dərhal main sonu|Çap bəzən yoxdur.|main işçini gözləmir.|Nəticələri oxu.|Hər iki nəticəni say.
İki işçi ilə 1,2,3,4 cəmini tap.|10. Giriş boş olsa nəticə 0 olsun.|Siyahını yarıya böl.|Hər hissə bir nəticə göndərsin.
Bir P ilə iki iş irəliləyə bilər?|Bəli, biri gözləyəndə digəri işləyir.|CPU doyanda nə ölçərsən?|İki mümkün qəbul sırasını yazıram.
Concurrency lets tasks make progress. Parallel work needs more execution resources.|İşlər növbə ilə irəliləyə bilər. Paralel iş əlavə icra resursu istəyir.
Kvadratların cəmi?|13|4+9.|25|Cəmi kvadrata yüksəltmirik.
Niyə sıra dəyişir?|Planlaşdırma sərbəstdir.|İki göndərən var.|Kanal dəyərləri qarışdırır.|Göndəriş sırası müəyyən edilməyib.
CPU doyubsa?|Profili ölç|Dar yeri tap.|İşçiləri limitsiz artır|Nüvə sayı artmır.
@@
package main

import (
	"fmt"
)

func main() {
	c := make(chan int)
	for _, x := range []int{2, 3} {
		go func(n int) { c <- n * n }(x)
	}
	fmt.Println(<-c + <-c)
}
@@
package main

import (
	"fmt"
)

func main() {
	a := []int{1, 2, 3, 4}
	c := make(chan int)
	for _, p := range [][]int{a[:len(a)/2], a[len(a)/2:]} {
		go func(v []int) {
			s := 0
			for _, x := range v {
				s += x
			}
			c <- s
		}(p)
	}
	fmt.Println(<-c + <-c)
}`)
