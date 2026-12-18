import {lesson} from '../data/lesson'
export default lesson('H6',String.raw`Proses sağdır, amma trafik niyə getməməlidir?
HTTP statusu|Hazırlıq siqnalını ayır.
Readiness trafik qəbul edə bilməyi, liveness prosesin yaşamasını göstərir. Miqrasiya gedən proses işləyə, amma sorğu qəbul edə bilməyə bilər.
Docker Compose lokal xidmətləri birləşdirir. Kubernetes planlaşdırılmış konteyner qruplarına Pod deyir, Service hazır ünvanlara yönləndirir. Cloud idarə olunan resurs verir, xərc və giriş qaydaları qalır. Structured logging sahəli jurnal, metrics toplu ölçü, tracing sorğunun hissələr üzrə izidir. Rollback əvvəlki versiyaya dönüşdür, sxem uyğun qalmalıdır.
deploy>readiness>trafik>müşahidə|Yeni versiya işə düşür. Prosesin başlaması sorğu qəbul edə bildiyini hələ göstərmir.|Readiness yoxlaması tələb olunan asılılıq hazır deyilsə 503 qaytarır.|Yalnız hazır nüsxələri balanslayıcıya əlavə et. Köhnə nüsxənin aktiv sorğularını bitir.|Xəta payını və gecikməni əvvəlki versiya ilə müqayisə et. Sxem uyğundursa geri qayıt.
Baza hazır deyil|503|Hazır olmayan nüsxə balanslayıcıdan çıxarılır.
Liveness DB-dən asılıdır|Hamı yenidən başlayır.|Restart sayı ilə DB xətasını tutuşdur.|Liveness-i prosesə bağla.|DB dayananda canlılıq 200 qalsın.
İki yoxlamanı ayır.|Proses sağdır, DB yoxdur → 200 və 503. Hazırda hər ikisi 200.|İki funksiya yaz.|Readiness asılılığı da yoxlayır.
Hadisə hesabatına nə yazırsan?|Təsir, vaxt xətti, səbəb, bərpa, məsul şəxs və yoxlanılan tədbir.|Geri dönüşü hansı metriklə seçərsən?|DB nasazlığında iki statusu göstərirəm.
A running process may not be ready. I send traffic only to ready instances.|İşləyən proses hazır olmaya bilər. Trafiki yalnız hazır nüsxələrə göndərirəm.
DB yoxdur.|503|Hazır deyil.|200|Bu canlılıq ola bilər.
Restart niyə zərərlidir?|Yük artır.|Bağlantılar yenidən açılır.|DB dərhal düzəlir.|Asılılıq ayrıdır.
Bir sorğunun gecikməsi?|Trace|Mərhələlər görünür.|Yalnız ümumi say|Müddət bilinmir.
@@
package main

import (
	"fmt"
	"net/http"
)

func ready(db bool) int {
	if !db {
		return http.StatusServiceUnavailable
	}
	return 200
}
func main() { fmt.Println(ready(false)) }
@@
package main

import (
	"fmt"
)

func live() int { return 200 }
func ready(db bool) int {
	if db {
		return live()
	}
	return 503
}
func main() { fmt.Println(live(), ready(false)); fmt.Println(live(), ready(true)) }`)
