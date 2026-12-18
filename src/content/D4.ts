import {lesson} from '../data/lesson'
export default lesson('D4',String.raw`Min socket üçün min thread lazımdırmı?
Linux prosesi|Hazırlıqla oxunu ayır.
Process ünvan məkanı olan prosesdir. Thread ortaq yaddaşdan istifadə edən icra axınıdır. Scheduler vaxt verir. Context switch zamanı bir axının registrləri saxlanır.
Syscall nüvəyə müraciətdir. File descriptor açıq resurs nömrəsidir. Blocking I/O axını gözlədir. Linux epoll çox deskriptorun hazırlığını bildirir. Virtual memory ünvanı fiziki səhifəyə xəritələyir. Page fault çatışmayan xəritəni həll edir, həmişə disk oxusu deyil.
fd 5>epoll>read>yenidən gözlə|Proses üçün fd 5 açıq socket-ə istinaddır. Fayl deskriptoru prosesə məxsus kiçik tam ədəddir.|epoll_wait qeydiyyatda olanlardan hazır olanları qaytarır. 1000 əlaqədən yalnız 4-ü hazır ola bilər.|Hazır olmaq bütöv mesaj demək deyil. Oxunan baytları topla, sərhədi protokol müəyyən edir.|Kənar siqnallı rejimdə bloklamayan oxunu EAGAIN-ə qədər davam etdir. Sıfır bayt əlaqənin bağlanmasını göstərə bilər.
1000 fd, 4 hazır|4 hadisə|Bir çağırışda hamısı hazır bildirilirsə yalnız dördü emala namizəddir.
Hazırdırsa tam mesaj gəlib|Yarımçıq JSON.|Oxunan baytları say.|Çərçivəni tamamlanana qədər yığ.|Mesajı iki hissədə göndər.
İki hissəni birləşdir.|2+3 bayt → 5. Hədd 5.|Uzunluğu saxla.|Həddən böyüyü rədd et.
Hazırlıq nəyi bildirir?|Oxu cəhdi mümkündür, EOF da ola bilər.|EAGAIN gəlsə nə edərsən?|Hazırlıqdan oxuya yolu çəkirəm.
A ready socket may return part of a message. I keep a buffer.|Hazır socket mesajın bir hissəsini verə bilər. Bufer saxlayıram.
4 hazır fd?|4 namizəd|Hazır dəstdir.|1000 oxu|Hamısı hazır deyil.
Page fault həmişə diskdir?|Xeyr|Sıfır səhifə ola bilər.|Bəli|Yumşaq hal var.
Qismən mesaj?|Buferlə|Davamı gələ bilər.|At|Məlumat itər.
@@
epoll_wait → [5,9,12,14]
read(5) → 2 bayt
5 baytlıq çərçivədə 3 qalır
@@
2 ≤ 5 → saxla
2 + 3 = 5 → emal et və buferi boşalt
6 → hədd xətası`)
