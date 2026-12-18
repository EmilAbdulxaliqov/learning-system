import {lesson} from '../data/lesson'
export default lesson('A6',String.raw`Optimallaşdırma həqiqətən işə yaradı?
Slice|Allocation sayını vaxtdan ayır.
GC artıq əlçatmaz obyektlərin yaddaşını təmizləyir. Lazımsız müvəqqəti ayırmalar yığımı tezləşdirə bilər. Əvvəl ölç, sonra tək dəyişiklik et.
Benchmark təkrarlanan ölçmədir. go test -bench=. -benchmem -count=5 -cpuprofile=cpu.out -memprofile=mem.out ilə test modulunda müqayisə apar. go tool pprof cpu.out prosessor vaxtını, heap profilində inuse_space qalan, alloc_space cəmi ayrılmış baytları göstərir.
baza ölçüsü>tutum seç>təkrar ölç>müqayisə|Eyni cihazda və Go versiyasında 1000 append üçün ns/op və allocs/op saxla.|make ilə uzunluğu sıfır, tutumu 1000 seç. İlk append indeks 0-a yazılmalıdır.|Giriş, ölçmə müddəti və nəticənin istifadəsi hər iki halda eyni qalsın.|Bir nəticəyə əsaslanma. Təkrarların yayılmasını yoxla və yaddaş qənaətinin real yükə təsirini ayrıca ölç.
4 ədəd|[0 1 2 3]|Tutumu 4 seçmək yenidən böyütməni önləyir.
make([]int,4) sonra 4 append|8 element.|Başlanğıc len artıq 4-dür.|len=0, cap=4 qur.|Çıxışda dörd ədəd say.
İki tutumu benchmark et.|1000 element. bench_test.go faylı, go test -bench=. -benchmem bench_test.go. Real rəqəmlər maşından asılıdır.|Eyni işi ölç.|Nəticəni xaricdə saxla.
Yüksək alloc_space sızmadır?|Sürətli yaradılıb atılan obyektlər də sayılır.|Sızmanı hansı profillə araşdırarsan?|İki profilin fərqini göstərirəm.
I measure before changing code. Allocated bytes may already be free.|Kodu dəyişməzdən əvvəl ölçürəm. Ayrılmış baytlar artıq azad ola bilər.
Çıxış uzunluğu?|4|4 əlavə.|8|İlkin len 0-dır.
Niyə təkrar?|Səs-küy var.|Yük dəyişir.|Nəticə sabitdir.|Ölçü dəyişə bilər.
CPU yükü?|CPU profili|Vaxtı göstərir.|Yalnız len|Vaxt ölçmür.
@@
package main

import (
	"fmt"
)

func main() {
	a := make([]int, 0, 4)
	for i := 0; i < 4; i++ {
		a = append(a, i)
	}
	fmt.Println(a)
}
@@
package main

import (
	"strconv"
	"testing"
)

var sink []int

func BenchmarkCap(b *testing.B) {
	for _, n := range []int{0, 1000} {
		b.Run(strconv.Itoa(n), func(b *testing.B) {
			for j := 0; j < b.N; j++ {
				a := make([]int, 0, n)
				for i := 0; i < 1000; i++ {
					a = append(a, i)
				}
				sink = a
			}
		})
	}
}`)
