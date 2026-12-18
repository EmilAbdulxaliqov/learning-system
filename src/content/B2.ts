import {lesson} from '../data/lesson'
export default lesson('B2',String.raw`Qəbul edən yoxdursa, göndərən hara gedir?
Goroutine|Buferin nə vaxt dolacağını hesabla.
Channel iki işi birləşdirən tipli ötürmə yoludur. Tutum 0-dırsa, bağlamanı əlbəəl ötürürsən. Tutum 1-dirsə, birini rəfə qoyub gedə bilərsən.
Buferli kanalda send yer, receive dəyər gözləyir. select hazır hallardan birini seçir. nil kanalın halı seçilmir, default varsa gözləmə olmur. Bağlı kanaldan əvvəl qalıq, sonra sıfır və false gəlir. Rəf bənzətməsinin sərhədi budur. Qapalı kanala göndəriş və ikinci close panic yaradır. Son göndərişi bilən tərəf bağlayır.
G1 göndərir>Bufer 1>close>G2 oxuyur
7|7 true, sonra 0 false|close dəyəri silmir. Birinci oxu növbəni boşaldır, ikincisi bağlanmanı bildirir.
ch := make(chan int) → ch <- 1 → <-ch|Əsas iş dayanır.|Qəbul nöqtəsinə çatan başqa goroutine yoxdur.|Qəbuledicini əvvəlcə başlat.|Sıfır tutumla işin vaxtında bitdiyini yoxla.
İki ədədi bufer olmadan ötür və cəmlə.|2, 3 → 5. Boş giriş də bağlanmalıdır.|Ayrı göndərən yarat.|range yalnız close-dan sonra bitir.
Niyə ok lazımdır?|0 etibarlı mesaj ola bilər. ok onu bağlı kanaldan ayırır.|Bağlı kanalı select-dən necə çıxararsan?|0, 1 və 3 tutumunda dayanma nöqtəsini tapıram.
An unbuffered send waits for a receiver. Closing keeps buffered values available.|Bufersiz göndəriş qəbul edəni gözləyir. Bağlama buferdəki dəyərləri saxlayır.
İlk oxunun ok nəticəsi nədir?|true|Buferdə 7 qalıb.|false|Hələ boş deyil.
nil kanal niyə select-də susur?|Hazır olmur.|Əməliyyat bloklanır.|Bağlı sayılır.|Bağlı kanalda oxu hazırdır.
İki göndərən var. Nə vaxt bağlayarsan?|Hər ikisi bitəndə|Artıq yazı yoxdur.|İlk qəbulda|İkinci yazı panic yarada bilər.
@@
package main

import "fmt"

func main() {
	ch := make(chan int, 1)
	ch <- 7
	close(ch)
	v, ok := <-ch
	fmt.Println(v, ok)
	v, ok = <-ch
	fmt.Println(v, ok)
}
@@
package main

import "fmt"

func main() {
	ch := make(chan int)
	go func() {
		defer close(ch)
		for _, n := range []int{2, 3} {
			ch <- n
		}
	}()
	sum := 0
	for v := range ch {
		sum += v
	}
	fmt.Println(sum)
}`)
