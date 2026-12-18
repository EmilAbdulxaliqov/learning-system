import {lesson} from '../data/lesson'
export default lesson('A4',String.raw`Kontekst əlavə edəndən sonra xəta tanınmır
error tipi|Xətanın kökünü itirmədən HTTP statusu seç.
Sentinel əvvəlcədən yaradılmış xəta dəyəridir. %w onu bükür. errors.Is bükülmüş səbəbi də yoxlayır.
Unwrap daxili səbəbə keçid verir. errors.As konkret xəta tipini tapıb sahələrini oxumağa imkan verir. Məsələn, Validation sahə adını daşıyır. Müştəriyə təhlükəsiz 400 və ya 404, gözlənilməz səbəbə 500 qaytar. Daxili mətni jurnalda saxla.
ErrMissing>%w>errors.Is>404|Axtarış qatı eyni ErrMissing dəyərini qaytarır. Eyni mətnlə iki errors.New çağırışı iki fərqli xətadır.|fmt.Errorf daxilində %w səbəbə keçidi saxlayır. %v yalnız mətn yaradır.|errors.Is zəncir boyunca uyğunluğu yoxlayır. Birbaşa == bükülmüş dəyəri tanımaya bilər.|HTTP sərhədində təhlükəsiz 404 cavabı hazırla. Daxili məlumatı yalnız uyğun jurnalda saxla.
İtmiş profil|true|Xəta mətni dəyişir, səbəblə əlaqə qalır.
fmt.Errorf("oxu: %v", err)|Gözlənilən 404 yerinə 500.|errors.Is nəticəsini yoxla. %v zəncir qurmur.|%w istifadə et.|İki dəfə bükülmüş xətanı sına.
Sahə xətasını tanıyıb statusu çap et.|age → 400 age. Naməlum xəta → 500.|Error metodu yaz.|errors.As üçün hədəfin ünvanı lazımdır.
Xəta mətninə görə qərar verərsən?|Mətn dəyişkəndir. Tipi və ya səbəbi yoxlayaram.|DB xətasını birbaşa göstərmək olarmı?|Bükülmüş iki növ xətanı ayırıram.
Wrapping keeps the cause. I check it before choosing a status.|Bükmə səbəbi saxlayır. Status seçməzdən əvvəl onu yoxlayıram.
Is nəticəsi?|true|%w istifadə edildi.|false|Eynilik üçün == işlədilmədi.
Niyə As?|Sahələri oxumaq üçün|Konkret tip tapılır.|Mətni tərcümə edir|Mətni dəyişmir.
Gizli DB səbəbi?|Təhlükəsiz 500|Detal daxildə qalır.|Səbəbi cavaba yaz|Məlumat sızır.
@@
package main

import (
	"errors"
	"fmt"
)

func main() {
	missing := errors.New("yoxdur")
	e := fmt.Errorf("profil: %w", missing)
	fmt.Println(errors.Is(e, missing))
}
@@
package main

import (
	"errors"
	"fmt"
)

type Validation struct{ Field string }

func (v *Validation) Error() string { return v.Field }
func status(e error) {
	var v *Validation
	if errors.As(e, &v) {
		fmt.Println(400, v.Field)
		return
	}
	fmt.Println(500)
}
func main() { status(fmt.Errorf("input: %w", &Validation{"age"})); status(errors.New("db")) }`)
