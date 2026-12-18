import {lesson} from '../data/lesson'
export default lesson('H1',String.raw`Pis sorğu niyə 200 aldı?
JSON|Başlıqları cavabdan əvvəl yaz.
net/http daxilində ServeMux marşrutu seçir. Middleware sorğu ətrafında əlavə qatdır. Məsələn, hər cavaba sorğu ID-si yaza bilər.
io.Reader axından oxuyur, io.Writer yazır. Body oxumadan əvvəl MaxBytesReader ilə ölçünü məhdudlaşdır. JSON Decoder-də naməlum sahələri rədd et və ikinci oxuda EOF tələb et. Pagination üçün limitə yuxarı hədd qoy. Serverdə ReadHeaderTimeout və WriteTimeout təyin et.
GET /items>marşrut>limit yoxlaması>JSON|Klient /items üçün limit=0 göndərir. Sorğu hələ heç bir məlumat oxumayıb.|Router metod və yolu uyğunlaşdırır. Middleware sorğu ID-sini kontekstə sala bilər.|Limit tam ədəd olsa da 1–50 aralığında deyil. Emalı burada saxla.|Content-Type və 400 statusunu gövdədən əvvəl yaz. Daxili xətanı JSON cavabına çıxarma.
limit=0|400|İlk Write avtomatik 200 göndərə bilər. Əvvəl status qoyulur.
w.Write(body); w.WriteHeader(400)|Status 200-dür.|İlk yazını tap.|Statusu əvvəl göndər.|httptest ilə kodu və məzmun tipini yoxla.
limit 1–50 üçün JSON nəticə hazırla.|51 → 400, 3 → 200. Rəqəm olmayanı rədd et.|Atoi xətasını yoxla.|Eyni strukturla xəta kodu qaytar.
Niyə xəta formatı sabit olmalıdır?|Klient mətn əvəzinə kodla işləyir.|Böyük gövdəyə hansı status uyğundur?|İki pis və bir düzgün sorğunu sınayıram.
I validate input first. I set the status before writing JSON.|Əvvəl girişi yoxlayıram. JSON yazmamış statusu təyin edirəm.
limit=0?|400|Hədd pozulur.|500|Klient xətasıdır.
200 niyə gedir?|İlk Write|Başlığı bağlayır.|Decoder|Cavab yazmır.
Böyük gövdə?|MaxBytesReader|Oxunu məhdudlaşdırır.|Sonsuz oxu|Yaddaş riski var.
@@
package main

import (
	"fmt"
	"net/http"
	"net/http/httptest"
)

func main() {
	m := http.NewServeMux()
	m.HandleFunc("GET /items", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Query().Get("limit") == "0" {
			w.WriteHeader(400)
		}
	})
	w := httptest.NewRecorder()
	m.ServeHTTP(w, httptest.NewRequest("GET", "/items?limit=0", nil))
	fmt.Println(w.Code)
}
@@
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strconv"
)

func list(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	n, e := strconv.Atoi(r.URL.Query().Get("limit"))
	if e != nil || n < 1 || n > 50 {
		w.WriteHeader(400)
		json.NewEncoder(w).Encode(map[string]string{"error": "invalid_limit"})
		return
	}
	json.NewEncoder(w).Encode(map[string]int{"limit": n})
}
func main() {
	for _, v := range []string{"51", "3", "x"} {
		w := httptest.NewRecorder()
		list(w, httptest.NewRequest("GET", "/?limit="+v, nil))
		fmt.Println(w.Code, w.Body.String())
	}
}`)
