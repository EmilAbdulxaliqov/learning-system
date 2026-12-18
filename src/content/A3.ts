import {lesson} from '../data/lesson'
export default lesson('A3',String.raw`Speak işləyir, bəs interface niyə qəbul etmir?
Pointer|T və *T metodlarını müqayisə et.
Struct sahələri birləşdirir. Interface tələb olunan metodları sadalayır. Ünvanı alına bilən p üçün p.Speak() avtomatik (&p).Speak() ola bilir.
Method set tipin metodlar çoxluğudur. *T həm T, həm *T metodlarını daşıyır. T yalnız dəyər qəbuledicilərini daşıyır. Embedding daxili sahənin metodlarını yuxarı çıxara bilər. Interface daxilində konkret tip və dəyər var. Typed nil zamanı tip məlumdur, dəyər nil-dir.
Pet>*Pet>Speaker>tip və dəyər|Pet dəyərinin metodlar çoxluğunda pointer qəbuledicili Speak yoxdur.|p ünvanlana bildiyi üçün p.Speak() çağırışı (&p).Speak() kimi işləyir.|Interface-ə mənimsətmədə bu qısaltma tətbiq olunmur. Speaker üçün &p ver.|(*Pet)(nil) saxlayan interfeysin tipi məlumdur. Buna görə s == nil yanlış olur.
Pet{} və (*Pet)(nil)|salam, false|Çağırış ünvan alır. Son müqayisədə interface konkret *Pet tipini saxlayır.
var s Speaker = Pet{}|Kompilyasiya alınmır.|Speak qəbuledicisini yoxla.|&Pet{} ötür.|var _ Speaker = (*Pet)(nil) yaz.
Dog daxilinə Pet yerləşdir. Interface ilə danışdır.|Bir Dog → salam. nil obyekt ötürmə.|Anonim sahə istifadə et.|Dog ünvanını ötür.
Typed nil xətası niyə nil deyil?|Dinamik tip var.|Funksiyadan nə qaytararsan?|Hər iki metod çoxluğunu sadalayıram.
A method call can take an address. Interface assignment checks the method set.|Metod çağırışı ünvan ala bilər. Mənimsətmə metodlar çoxluğunu yoxlayır.
s == nil?|false|Tip qalır.|true|Yalnız dəyər nil-dir.
Pet niyə çatmır?|Speak pointer istəyir.|Pet-də yoxdur.|Ad kiçikdir.|Speak böyük hərflidir.
Müqaviləni harada yoxlayaq?|Kompilyasiyada|Tip təsdiqi kifayətdir.|Yalnız yük altında|Tip statikdir.
@@
package main

import (
	"fmt"
)

type Pet struct{}
type Speaker interface{ Speak() }

func (*Pet) Speak() { fmt.Println("salam") }
func main()         { p := Pet{}; p.Speak(); var s Speaker = (*Pet)(nil); fmt.Println(s == nil) }
@@
package main

import (
	"fmt"
)

type Pet struct{}
type Dog struct{ Pet }

func (*Pet) Speak() { fmt.Println("salam") }
func main()         { var s interface{ Speak() } = &Dog{}; s.Speak() }`)
