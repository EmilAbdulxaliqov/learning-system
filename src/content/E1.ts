import {lesson} from '../data/lesson'
export default lesson('E1',String.raw`Orta 50 ms ikən müştəri niyə 2 saniyə gözləyir?
Sıralama|Faizlik gecikməni seç.
Funksional tələb sifarişi saxlamaqdır. Qeyri-funksional tələb bunu 200 ms daxilində etməkdir. p95 sıralanmış cavabların 95 faizinin aşmadığı həddir.
Reliability nasazlıqda düzgünlük, scalability yük artımına uyğunlaşma, maintainability dəyişikliyin sadəliyidir. Məlumat modelində sifariş ID-si sabit qalsın. Sxem təkamülündə yeni valyuta sahəsini əvvəl seçimli oxu, köhnə qeydləri doldur, sonra məcburi et.
ölç>sırala>mövqe>hədd|100 sorğunun 98-i 10 ms, ikisi 2010 ms çəkir. Orta müddət 50 ms olur.|Ölçüləri kiçikdən böyüyə sırala. İlk 98 mövqedə 10 ms var.|Yuxarı yuvarlaqlaşdırma ilə p95 mövqeyi 95, p99 mövqeyi 99 olur.|p95 10 ms olsa da p99 2010 ms-dir. Yavaş qrup üçün ayrıca gecikmə həddi seç.
98×10 və 2×2010 ms|p50=10, p95=10, p99=2010|Yuxarı yuvarlaq mövqe üsulunda 99-cu ölçü artıq yavaşdır. Orta 50 ms edir.
avg < 200 → normal|İki istifadəçi gözləyir.|Paylanmanın quyruğuna bax.|p99 və xəta sayını izlə.|2% yavaş nümunə əlavə et.
Beş ölçüdən median və p95 tap.|1,2,3,4,90 → 3 və 90. İnterpolasiya etmə.|Mövqe 1-dən sayılır.|Nisbəti 5-ə vur.
Niyə p99 bahadır?|Az sayda müşahidədə həssasdır, daha çox ölçü lazımdır.|Regionların p99-unu ortalamaq olarmı?|Üç həddi əl ilə tapıram.
An average hides slow requests. I also check tail latency.|Orta yavaş sorğuları gizlədir. Ən gec cavablara da baxıram.
p99?|2010|99-cu mövqe.|50|Orta qiymətdir.
Sxem niyə mərhələlidir?|Köhnə oxucu işləyir.|Buraxılışlar üst-üstə düşür.|Həcmi silmək üçün|Tarixçə saxlanır.
Pik yük artır.|Yük testi qur|Miqyas həddi görünür.|Orta ilə kifayətlən|Pik itər.
@@
(98 × 10 + 2 × 2010) / 100 = 50 ms
ceil(0.99 × 100) = 99
@@
ceil(5 × 0.50) = 3 → 3 ms
ceil(5 × 0.95) = 5 → 90 ms`)
