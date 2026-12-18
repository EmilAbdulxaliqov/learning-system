import {lesson} from '../data/lesson'
export default lesson('B5',String.raw`İşçi sayını artırdım, sürət niyə dəyişmədi?
Kanal və WaitGroup|Dar resursu və gözləyən işləri say.
Worker pool sabit işçi qrupudur. Fan-out işi paylayır, fan-in nəticələri birləşdirir. Pipeline mərhələləri kanal vasitəsilə bağlayır.
Semaphore tutumu məhdud icazə sayıdır. Məsələn, dörd işçiyə iki DB bağlantısı varsa, qalanları gözləyir. Backpressure yavaş oxucu dolu növbə vasitəsilə istehsalçını saxlayanda yaranır. Uzun növbə xidməti sürətləndirmir.
istehsal>növbə>işçilər>DB
1,2,3|6|İki işçi eyni kanaldan oxuyur. Nəticələrin sırası sərbəstdir.
wg.Wait(); for v := range out|İcra donur.|Bufer dolubsa, işçi göndərişi bitirə bilmir.|Wait və close-u başqa goroutine-ə keçir.|Bufer 0 ilə bütün nəticələri topla.
Paralel kvadratları cəmlə.|1,2,3 → 14. Ən çox iki işçi. Boş giriş bağlansın.|İşçilər işi range ilə götürsün.|Yalnız hamısı bitəndə çıxışı bağla.
Növbə dolanda nə edərsən?|Mənbəni saxlayaram və ya yükü rədd edərəm.|Ləğv zamanı növbədəki işlərə nə olur?|8 işi iki bağlantıda saniyələrlə bölürəm.
A pool limits active work. A slow database can limit throughput.|Hovuz aktiv işi məhdudlaşdırır. Yavaş baza sürəti azalda bilər.
3 işçi, 2 bağlantı. Paralel DB işi?|2|İki icazə var.|3|Biri gözləyir.
Niyə istehsal dayanır?|Bufer dolub.|Boş yer lazımdır.|Kanal bağlanıb.|Onda panic olardı.
Sıra vacibdirsə?|İndeksə görə yığ|Gəliş dəyişkəndir.|İlk gələn birincidir|İş vaxtları fərqlənir.
@@
package main

import (
	"fmt"
)

func main() {
	jobs := make(chan int, 3)
	out := make(chan int)
	for i := 1; i <= 3; i++ {
		jobs <- i
	}
	close(jobs)
	for i := 0; i < 2; i++ {
		go func() {
			for v := range jobs {
				out <- v
			}
		}()
	}
	fmt.Println(<-out + <-out + <-out)
}
@@
package main

import (
	"fmt"
	"sync"
)

func main() {
	in, out := make(chan int), make(chan int)
	var w sync.WaitGroup
	for i := 0; i < 2; i++ {
		w.Add(1)
		go func() {
			defer w.Done()
			for n := range in {
				out <- n * n
			}
		}()
	}
	go func() {
		for _, v := range []int{1, 2, 3} {
			in <- v
		}
		close(in)
		w.Wait()
		close(out)
	}()
	s := 0
	for v := range out {
		s += v
	}
	fmt.Println(s)
}`)
