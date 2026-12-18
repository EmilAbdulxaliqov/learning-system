import {lesson} from '../data/lesson'
export default lesson('B3',String.raw`İki artımdan sonra sayğac niyə 1-dir?
Goroutine|Kritik sahənin sərhədini çək.
Data race eyni yaddaşa sıralanmamış, ən azı biri yazı olan ziddiyyətli girişdir. Race condition daha genişdir. Hətta ayrı-ayrı təhlükəsiz oxu və yazı birlikdə məntiqi yarış yarada bilər.
Happens-before müşahidə edilən sıralama əlaqəsidir. Mutex kilidində Unlock sonrakı uğurlu Lock-dan əvvəldir. RWMutex çox oxucuya, tək yazana icazə verir. Atomics tək sayğaca uyğundur. go run -race main.go yalnız keçilən yolları müşahidə edir.
oxu>artır>yaz>kilidi burax
İki artım|2|Kritik hissə oxudan yazıya qədərdir. Wait bitməni gözləyir.
mu.Lock(); v:=n; mu.Unlock(); mu.Lock(); n=v+1; mu.Unlock()|Artım itə bilər.|Oxu ilə yazı arasındakı boşluğa digər işi yerləşdir.|İkisini bir kiliddə saxla.|1000 artımın nəticəsini və -race çıxışını yoxla.
Kilidi atomik sayğacla əvəz et.|1000 iş → 1000. Nəticəni Wait-dən sonra oxu.|atomic.Int64 seç.|Load və Store cütü əvəzinə Add çağır.
Race detector təmizdirsə, nəticə doğrudurmu?|Ölçülməyən icra və məntiqi yarış qala bilər.|İki balansı necə qoruyarsan?|1 və 2 verən addımları göstərirəm.
A lock protects the whole update. The race detector checks executed paths.|Kilid bütün yeniləməni qoruyur. Detektor işlənmiş yolları yoxlayır.
İki iş kilidlə?|2|Artımlar ayrıdır.|1|İtmiş yazı qorunur.
Niyə təkcə Wait çatmır?|İşlər bir-birini gözləmir.|Wait yalnız bitməni izləyir.|Wait kiliddir.|Kritik sahə yaratmır.
İki bağlı sahə?|Ortaq mutex|İnvariant birlikdə qorunur.|İki sərbəst Add|Aralıq hal görünür.
@@
package main

import (
	"fmt"
	"sync"
)

func main() {
	var m sync.Mutex
	var w sync.WaitGroup
	n := 0
	for i := 0; i < 2; i++ {
		w.Add(1)
		go func() { defer w.Done(); m.Lock(); n++; m.Unlock() }()
	}
	w.Wait()
	fmt.Println(n)
}
@@
package main

import (
	"fmt"
	"sync"
	"sync/atomic"
)

func main() {
	var n atomic.Int64
	var w sync.WaitGroup
	for i := 0; i < 1000; i++ {
		w.Add(1)
		go func() { defer w.Done(); n.Add(1) }()
	}
	w.Wait()
	fmt.Println(n.Load())
}`)
