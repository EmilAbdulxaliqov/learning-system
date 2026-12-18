import {lesson} from '../data/lesson'
export default lesson('B4',String.raw`Müştəri getdi, goroutine niyə qaldı?
Kanal|Ləğvi bütün gözləmə nöqtələrinə çatdır.
Context sorğunun ömrünü daşıyır. Deadline son vaxt, cancellation vaxtından əvvəl dayandırma siqnalıdır. Siqnal funksiyanı özü dayandırmır.
WaitGroup bitməni izləyir. errgroup.WithContext ilk xəta zamanı qonşu işlərə ləğv göndərir. Deadlock qarşılıqlı gözləmə, leak artıq lazım olmayan goroutine-in qalmasıdır. Graceful shutdown yeni işi kəsir, aktiv işə möhlət verir, sonra qalanını ləğv edir.
sorğu>cancel>Done>Wait|Sorğunun ömrünü kontekstlə işçiyə ötür. İşçini başlatmazdan əvvəl WaitGroup sayğacını artır.|cancel ləğv siqnalı verir. Funksiya bununla işçinin dayanmasını gözləmir.|İşçi ctx.Done() kanalından siqnal alıb gözləmədən çıxır. Təmizləmə işləri defer ilə gedir.|İşçi wg.Done() çağıranda sayğac azalır. Sıfıra enəndə Wait qayıdır.
Ləğv|context canceled|Done bağlanır, işçi Err-i çap edir və Done metodu ilə sayğacı azaldır.
out <- v|Müştəri gedəndə işçi qalır.|Goroutine profilində send gözləməsini tap.|Göndərişlə ctx.Done arasında select qur.|Oxucusuz kanalda ləğvdən sonra çıxışı gözlə.
Oxucusuz göndərişi ləğv et.|1 → dayandı. Bufer yoxdur.|Context yarat.|Ləğvi select-dən əvvəl et.
cancel niyə kifayət etmir?|İşçi siqnalı oxumalıdır.|DB çağırışına hansı konteksti ötürərsən?|Gözləyən işçini vaxtında dayandırıram.
Cancellation is a signal. Each worker must listen for it.|Ləğv siqnaldır. Hər işçi onu izləməlidir.
Err nədir?|context canceled|Açıq ləğv var.|nil|Done artıq bağlanıb.
Leak niyə qalır?|Send gözləyir.|Oxucu yoxdur.|GC onu silər.|Aktiv işçi avtomatik yığılmır.
İlk xətada birlikdə dayanmaq?|errgroup.WithContext|Siqnal paylaşılır.|Yalnız WaitGroup|Xəta daşımır.
@@
package main

import (
	"context"
	"fmt"
	"sync"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	var w sync.WaitGroup
	w.Add(1)
	go func() { defer w.Done(); <-ctx.Done(); fmt.Println(ctx.Err()) }()
	cancel()
	w.Wait()
}
@@
package main

import (
	"context"
	"fmt"
)

func main() {
	ctx, cancel := context.WithCancel(context.Background())
	out := make(chan int)
	cancel()
	select {
	case out <- 1:
	case <-ctx.Done():
		fmt.Println("dayandı")
	}
}`)
