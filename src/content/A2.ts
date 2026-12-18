import {lesson} from '../data/lesson'
export default lesson('A2',String.raw`Funksiyadan çıxanda ünvan niyə itmir?
Funksiya|Kopyalanan dəyərlə saxlanılan ünvanı ayır.
Pointer dəyişənin ünvanını daşıyır. Go arqumenti dəyər kimi ötürür. Ünvanın surətini alsan da həmin xanaya yaza bilərsən.
Stack çağırış yığını, heap daha uzunömürlü obyektlər üçün sahədir. Escape analysis ünvanın harada istifadə ediləcəyini araşdırır. Kompilyator allocation (yer ayırma) qərarını dəyişə bilər. go build -gcflags=-m main.go ilə konkret yığımı yoxla. Closure xarici dəyişəni saxlayan funksiyadır.
n=5>ünvan &n>yazı *p>n=6|n üçün bir xana ayır və ora 5 yaz. Bu sxem yaddaşın hansı hissəsinin seçildiyini göstərmir.|p dəyişəni n-in ünvanının surətini alır. p-ni başqa ünvana yönəltmək n-i dəyişməz.|*p ilə həmin xanadakı 5 oxunur və bir vahid artırılır.|n-i yenidən oxuyanda 6 görünür. Ünvanın özü dəyişməyib.
5|6|p ünvanın surətidir. *p həmin ünvandakı ədəddir.
func add(n int){n++}|Sayğac yerində qalır.|Arqumentin ünvanlarını müqayisə et.|Ünvan ötür və ya nəticə qaytar.|5-in 6 olduğunu yoxla.
Başlanğıcı 5 olan closure yaz. İki dəfə çağır.|6 sonra 7. İki sayğac paylaşmasın.|Funksiya qaytar.|n-i xarici funksiyada yarat.
Lokal dəyişənin ünvanını qaytarmaq təhlükəsizdirmi?|Bəli, Go onun ömrünü qoruyur.|Inlining qərarı dəyişə bilərmi?|Ünvanla və dəyərlə iki fərqli nəticəni göstərirəm.
Go copies arguments. A copied pointer still refers to the same value.|Go arqumentləri köçürür. Pointer surəti eyni dəyərə istinad edir.
5 artırılsa?|6|Ünvanla yazılır.|5|Surət ünvandır.
Heap həmişə lazımdır?|Xeyr|Kompilyator optimallaşdıra bilər.|Bəli|Dil bunu tələb etmir.
Yaddaş qərarını necə araşdırarsan?|-gcflags=-m|Analizi göstərir.|go fmt|Yalnız formatlayır.
@@
package main

import (
	"fmt"
)

func inc(p *int) { (*p)++ }
func main()      { n := 5; inc(&n); fmt.Println(n) }
@@
package main

import (
	"fmt"
)

func counter(n int) func() int { return func() int { n++; return n } }
func main()                    { f := counter(5); fmt.Println(f(), f()) }`)
