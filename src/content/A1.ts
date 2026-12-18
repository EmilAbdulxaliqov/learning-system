import {lesson} from '../data/lesson'
export default lesson('A1',String.raw`append-dən sonra niyə digər slice da dəyişdi?
Go-da dəyişənlər və indekslər|Ortaq massivi izləyərək append nəticəsini əvvəlcədən hesabla.
Array sabit uzunluqlu massivdir. Slice isə həmin massivin bir hissəsini göstərən təsvirçidir. Menyudakı pəncərə kimi düşün. Pəncərəni daraltmaq arxadakı əşyaları çoxaltmır. Amma adi pəncərədən fərqli olaraq slice ilə gördüyün dəyəri dəyişə də bilirsən.
Backing array elementlərin yerləşdiyi əsas massivdir. Təsvirçi başlanğıcı, len (görünən uzunluq) və cap (həmin başlanğıcdan istifadə edilə bilən tutum) saxlayır. İki təsvirçi eyni xanaya çıxış verirsə, buna aliasing deyilir. a[1:3] üçün başlanğıc 1, len 2, cap 3 olur. a[:2:2] yalnız həddi dəyişir. Tutum çatmayanda append yeni massiv ayırır, köhnə elementləri ora daşıyır və yeni təsvirçi qaytarır. Artım əmsalı dilin zəmanəti deyil. Müstəqil nüsxə üçün make ilə yer açıb copy çağır. İçəridə pointer varsa, onun göstərdiyi obyekt yenə ortaq ola bilər.
a · 4 element>b · ilk iki xana>append · 99>indeks 2
10, 20, 30, 40 və 99|[10 20 99 40] / [10 20 99]|b-nin uzunluğu 2, tutumu 4-dür. append üçüncü xanaya 99 yazır. a-nın uzunluğu dəyişməsə də, indeks 2-də yeni dəyər görünür.
dst := make([]int, 0, 2) → copy(dst, b)|Heç nə köçmür.|copy nəticəsini çap et. Kiçik uzunluq sıfırdır.|dst := make([]int, len(b)) ilə başla.|İki elementi köçür, dst[0] dəyişəndə b[0] sabit qalmalıdır.
a[:2:2] götür, b[0] = 7 yaz, sonra 99 əlavə et. Hər iki slice-ı çap et.|Ən azı iki element. Verilən giriş üçün [7 20 30 40] və [7 20 99].|Əvvəl b[0] ilə a[0] ünvanını müqayisə et.|Yeni massiv yalnız üçüncü elementə yer lazım olanda ayrılır.
API-yə verilən slice-ı necə qoruyarsan?|Tutumu məhdudlaşdırmaq append yazısını ayırır. Mövcud elementləri də qorumaq üçün ayrıca nüsxə lazımdır.|Bəs elementlər özləri slice olsa necə?|İki ssenarini və b[0] yazısının təsirini kağızda səhvsiz çəkirəm.
A slice can share its array with another slice. Append uses that array if there is enough space. Otherwise it allocates a new one.|İki slice eyni massivdən istifadə edə bilər. Yer çatırsa, append həmin massivdən istifadə edir. Çatmasa, yenisini ayırır.
a[:2] ilə append-dən sonra a[2] neçədir?|99|Ortaq massivdə növbəti indeks 2-dir.|30|Tutum məhdudlaşdırılmayıb.|40|40 sonuncu xanadadır.
a[:2:2] niyə birbaşa yazını ayırmır?|Yalnız tutumu məhdudlaşdırır.|Başlanğıc ünvan dəyişmir.|Həmişə yeni massiv yaradır.|Köçürmə slicing əməliyyatının hissəsi deyil.
Kitabxana b[1]-i dəyişə bilər. Nə edərsən?|make və copy|int elementləri ayrıca yaddaşa köçür.|Yalnız cap-i azaldaram.|İndeks 1 yenə əlçatandır.
@@
package main

import "fmt"

func main() {
    a := []int{10, 20, 30, 40}
    b := a[:2]
    b = append(b, 99)
    fmt.Println(a)
    fmt.Println(b)
}
@@
package main
import "fmt"
func main(){
 a:=[]int{10,20,30,40}
 b:=a[:2:2]
 b[0]=7
 b=append(b,99)
 fmt.Println(a)
 fmt.Println(b)
}`)
