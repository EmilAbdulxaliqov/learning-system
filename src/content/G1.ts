import {lesson} from '../data/lesson'
export default lesson('G1',String.raw`Bu sətir neçə dəfə işləyir?
İç-içə dövrlər|Gövdə ilə şərt yoxlamalarını ayrı hesabla.
İlk sətirdə dörd, sonrakında üç, sonra iki və bir xana boyanır. Üçbucağı çevirib yanına qoysan, eni n+1, hündürlüyü n olan düzbucaqlı alınar.
Big O yuxarı, Ω aşağı, Θ iki tərəfli asimptotik həddir. n(n+1)/2 işi Θ(n²), sayğacların əlavə yeri Θ(1)-dir. Addımda ölçünü yarılamaq log₂ n səviyyə yaradır. Rekursiya ağacında hər çağırış k dəfə n−1-ə gedirsə, n≥1 üçün 1+k+…+kⁿ⁻¹ düyün var. Çağırış sayı eksponensial, aktiv yığın dərinliyi xəttidir.
i = 0 · 4>i = 1 · 3>i = 2 · 2>i = 3 · 1
n = 4|10|Xarici şərt 5, daxili şərt 10+4=14 dəfə yoxlanır.
j <= n-i|Hər sətir bir xana uzanır.|Sıfırdan başlayan j son həddi də daxil edir.|j < n-i yaz.|n=1 üçün 1 icra gözlə.
İterasiya etmədən gövdə sayını tap.|0 ≤ n ≤ 10⁶. 4 → 10, 0 → 0.|1-dən n-ə qədər cəmdir.|int64 istifadə et.
İki dövr həmişə kvadratikdirmi?|Daxili limit sabit 5 olsa ümumi iş 5n olar.|j hər dəfə ikiqat artsa necə?|n=4 üçün 10 icra və 15, 40 çağırışı hesablayıram.
The inner loop gets shorter. The total work still grows quadratically.|Daxili dövr qısalır. Ümumi iş yenə kvadratik artır.
n=4, üç budaq neçə çağırışdır?|40|1+3+9+27.|27|Yalnız yarpaqları saydın.
Niyə 14 şərt testi var?|Hər sətirdə son test uğursuzdur.|10+4.|Yalnız 10 test var.|Son yoxlamaları unutdun.
Yalnız sayı istəyirəm. Nə seçək?|Düstur|Sabit sayda əməl kifayətdir.|Rekursiya|Eyni cəmi artıq işlə hesablayır.
@@
package main

import "fmt"

func main() {
	n, count := 4, 0
	for i := 0; i < n; i++ {
		for j := 0; j < n-i; j++ {
			count++
		}
	}
	fmt.Println(count)
}
@@
package main

import "fmt"

func main() { var n int64 = 4; fmt.Println(n * (n + 1) / 2) }`)
