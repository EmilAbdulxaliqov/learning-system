import {lesson} from '../data/lesson'
export default lesson('E3',String.raw`Adımı dəyişdim, niyə köhnə ad qayıtdı?
Tranzaksiya|Yazıdan sonrakı oxunu yönləndir.
Replication lag dəyişikliklə onun surətə çatması arasındakı vaxtdır. Asinxron təsdiq sürətlidir, amma istifadəçi köhnə versiyanı oxuya bilər.
Single-leader bir yazı mərkəzi saxlayır. Multi-leader bir neçə yazı mərkəzində konflikt həlli tələb edir. Leaderless modeldə müştəri bir neçə nüsxə ilə danışır. Sinxron təsdiq replikanı gözləyir. Failover zamanı geri qalmış namizəd yazı itirə bilər. R+W>N sabit dəstdə kəsişmə verir, paralel yazıların sırasını özü həll etmir.
yaz>təsdiq>gecikmə>oxu
Gecikmə 3 s, oxu 1 s|Köhnə ad|Read-your-writes öz təsdiqlənmiş yazını görmək zəmanətidir. Əsasdan oxumaq əlavə yük gətirir.
POST sonra təsadüfi replika|Profil geri dönür.|Replikanın tətbiq etdiyi jurnal mövqeyinə bax.|Sessiyanın yazı mövqeyini saxla.|3 s gecikmədə dərhal oxu.
3 nüsxədə 2 yazı təsdiqi var. Kəsişən minimal oxu sayını tap.|N=3, W=2 → 2. Dəst dəyişməsin.|R+W>N.|Bərabərlik çatmır.
Yeni lider necə seçilməlidir?|Təsdiqlənmiş jurnalı və seçki protokolunu nəzərə al.|Köhnə lider qayıtsa necə?|Köhnə oxunu saniyə ilə göstərirəm.
A replica can lag behind. I read my update from the leader.|Replika geri qala bilər. Öz yeniləməmi liderdən oxuyuram.
1-ci saniyədə replika?|Köhnə|3 saniyə lazımdır.|Yeni|Təsdiq tətbiq demək deyil.
Sinxron yazı niyə gecikir?|Təsdiq gözləyir.|Şəbəkə yolu var.|Oxu silinir.|Oxular davam edir.
Öz yazımı görməliyəm.|Mövqeyə çatmış replika|Yazı tətbiq olunub.|İstənilən replika|Geri qala bilər.
@@
t=0  primary → v2
t=1  replica → v1
t=3  replica → v2
@@
R=1 → 1+2=3, kəsişmə məcburi deyil.
R=2 → 2+2=4, ən azı bir ortaq nüsxə.`)
