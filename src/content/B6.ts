import {lesson} from '../data/lesson'
export default lesson('B6',String.raw`Bir konfiqurasiya neçə dəfə açılır?
Mutex|Koordinasiya vasitəsini ehtiyaca görə seç.
sync.Once bir əməliyyatı bir dəfə çağırır. Başlanğıcda onsuz da tək çağırış varsa adi funksiya yetər. Panic-dən sonra Once yenidən sınamır.
Cond şərt dəyişəndə gözləyəni oyadır, şərti dövrdə yoxla. Sadə xəbər üçün kanal yetər. Pool müvəqqəti obyektləri təkrar verir, istənilən anda ata bilər. Ucuz obyektə yerli dəyişən kifayətdir. Or-channel ilk siqnalda bitir, iki mənbəyə select yetər. Tee-channel axını iki oxucuya verir, sürətli iki əməl üçün bir dövr bəsdir. Bridge-channel kanallar axınını ardıcıl açır, sabit iki kanal üçün iki range yaz.
Do>iş>Do>ötür|Üç çağırış eyni sync.Once obyektinə müraciət edir.|İlk çağırış konfiqurasiyanı oxuyur. Eyni vaxtda gələn digərləri tamamlanmanı gözləyir.|İkinci və üçüncü çağırışda funksiya artıq işləmir. Sayğac 1 qalır.|Yükləmə xətasında yenidən cəhd tələb olunursa ayrıca vəziyyət və kilid saxla.
Üç Do|1|Üçü eyni Once istifadə edir.
for daxilində var once sync.Once|İş təkrar gedir.|Hər dəfə yeni qoruyucu yaranır.|Once-ı paylaş.|Üç çağırışda bir təsir say.
İki dayanma kanalından birini gözlə.|b bağlıdır → b. a açıqdır.|select qur.|default yazma.
Pool daimi keşdirmi?|Obyektin qalması zəmanətli deyil.|Tee-də yavaş oxucu nə edir?|Altı üsula sadə alternativ deyirəm.
Once runs a function once. A pool can drop objects.|Once funksiyanı bir dəfə işlədir. Hovuz obyektləri ata bilər.
n?|1|Eyni Once.|3|Do sayı fərqlidir.
Cond niyə dövrdədir?|Şərt dəyişə bilər.|Kilid yenidən alınır.|Həmişə doğrudur.|Başqası işi götürə bilər.
İki siqnal?|select|Sadə seçim.|Pool|Siqnal daşımır.
@@
package main

import (
	"fmt"
	"sync"
)

func main() {
	var o sync.Once
	n := 0
	for i := 0; i < 3; i++ {
		o.Do(func() { n++ })
	}
	fmt.Println(n)
}
@@
package main

import (
	"fmt"
)

func main() {
	a, b := make(chan int), make(chan int)
	close(b)
	select {
	case <-a:
		fmt.Println("a")
	case <-b:
		fmt.Println("b")
	}
}`)
