import {lesson} from '../data/lesson'
export default lesson('F1',String.raw`Gündəlik sorğudan pik yükə necə keçək?
Vahid çevirmə|Hesablama gücü və yaddaş büdcəsi qur.
RPS saniyədə sorğu sayıdır. Günə orta hesab pik saatı gizlədir. Saxlama üçün cavabın şəbəkə həcmi ilə bazaya yazılan baytları ayır.
Gecikmə büdcəsi mərhələlərə bölünən ümumi həddir. 200 ms-dən 40 şəbəkə, 100 DB və 30 emala ayrılsa 30 ms ehtiyat qalır. Ayrı-ayrı p99-ların cəmi ümumi p99 deyil. Artıq ehtiyat əlçatanlığı artırır, amma boş resurs xərcidir.
gün>saniyə>pik>həcm|Gündəlik 8 640 000 sorğunu paylamaq üçün əvvəl ölçü vahidlərini yaz.|Bir gün 24 × 60 × 60 = 86 400 saniyədir. Orta yük 100 sorğu/s olur.|Beşqat pik 500 sorğu/s tələb edir. Ehtiyat payını ayrıca hesabla.|Hər sorğu 1000 bayt yazsa gündə 8,64 GB alınır. İndekslər və replikalar bu rəqəmə daxil deyil.
8 640 000 sorğu/gün, pik ×5|500 RPS|Gündə 86400 saniyə var. 1000 baytlıq yazı onluq ölçüdə gündə 8,64 GB tutur.
gündəlik / 24 = RPS|Güc 3600 dəfə artıqdır.|Nəticənin vahidi saatdır.|Saatı saniyəyə çevir.|86400 sorğu/gün üçün 1 gözlə.
100 min monitorun paralelliyini hesabla.|60 s interval, 120 ms orta → 200 aktiv. Sabit axın götür.|Əvvəl saniyədə işi tap.|Müddəti saniyəyə çevir.
Orta paralellik limitdirmi?|Xeyr, pik və quyruq gecikməsini ayrıca ölçmək lazımdır.|Retry hansı yükü artırır?|Üç vahidi səhvsiz çevirirəm.
I divide daily requests by seconds per day. I add capacity for peaks.|Gündəlik sorğunu günün saniyələrinə bölürəm. Pik üçün güc artırıram.
Pik neçədir?|500|100×5.|100|Ortadır.
Niyə 0,12 istifadə edilir?|Saniyə lazımdır.|120 ms bölünür.|Faizdir.|Müddətdir.
Dəqiq limit üçün?|Yük sınağı|Ölçü lazımdır.|Yalnız orta|Pik yoxdur.
@@
8 640 000 / 86 400 = 100 sorğu/s
100 × 5 = 500 sorğu/s
8 640 000 × 1000 B = 8,64 GB
@@
100000 / 60 ≈ 1666,67 yoxlama/s
1666,67 × 0,12 s ≈ 200
Bu nəzəri ortadır, benchmark deyil.`)
