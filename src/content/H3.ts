import {lesson} from '../data/lesson'
export default lesson('H3',String.raw`Yaşıl test niyə səhvi tutmadı?
Go funksiyaları|Sərhəd hallarını ayrıca sına.
Unit test tək davranışı, integration test bir neçə real hissənin əlaqəsini yoxlayır. Table-driven test girişləri gözlənilən nəticələrlə yan-yana saxlayır.
httptest.NewRecorder cavabı yaddaşa yazır. NewServer isə lokal HTTP bağlantısını da sınayır. CI hər dəyişiklikdə go test ./... və go test -race ./... işlədir. Benchmark üçün go test -bench=. -benchmem istifadə et. Yarış detektoru yalnız işləyən yolları görür.
giriş>əməliyyat>gözlənti>müqayisə|Cədvəldə 0, 1 və 51 kimi sərhəd dəyərləri ver. Tam yoxlama üçün 50 də əlavə et.|Hər sətirdə eyni yoxlama funksiyasını çağır. Girişləri bir-birindən asılı etmə.|0 və 51 rədd edilməli, 1 və 50 qəbul olunmalıdır.|Faktiki cavab fərqlidirsə t.Errorf ilə giriş, nəticə və gözləntini göstər.
0,1,51|Üç dəfə true|Hər sətirdə faktiki cavab gözlənti ilə müqayisə edilir.
if got != want { fmt.Println("fail") }|CI uğurlu görünür.|Çap test statusunu dəyişmir.|t.Errorf istifadə et.|Qəsdən səhv gözlənti ilə uğursuzluğu təsdiqlə.
1–50 həddini real testə çevir.|0,1,50,51. Faylı limit_test.go kimi saxla və go test limit_test.go işə sal. Gözlənti ok.|testing paketini qoş.|Hər sətirdə giriş və nəticəni göstər.
Niyə təkcə örtük faizi yetmir?|Sətir icra oluna bilər, nəticə yoxlanmaya bilər.|Miqrasiyanı harada sınayarsan?|Hər iki sərhədi və qonşularını test edirəm.
A test needs an assertion. I include boundary values.|Test nəticəni yoxlamalıdır. Sərhəd dəyərlərini əlavə edirəm.
51 etibarlıdır?|Xeyr|50 son həddir.|Bəli|Hədd aşılıb.
Çap niyə çatmır?|Testi uğursuz etmir.|t.Error lazımdır.|CI çıxışı oxumur.|Problem statusdur.
SQL inteqrasiyası?|Müvəqqəti baza|Real sintaksis yoxlanır.|Sadəcə mock|SQL icra edilmir.
@@
package main

import (
	"fmt"
)

func main() {
	for _, c := range []struct {
		n    int
		want bool
	}{{0, false}, {1, true}, {51, false}} {
		fmt.Println((c.n >= 1 && c.n <= 50) == c.want)
	}
}
@@
package main

import (
	"testing"
)

func TestLimit(t *testing.T) {
	for _, c := range []struct {
		n    int
		want bool
	}{{0, false}, {1, true}, {50, true}, {51, false}} {
		if got := c.n >= 1 && c.n <= 50; got != c.want {
			t.Errorf("%d: %v", c.n, got)
		}
	}
}`)
