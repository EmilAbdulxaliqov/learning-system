import {lesson} from '../data/lesson'
export default lesson('E4',String.raw`Dördüncü qovşaq niyə açarları köçürür?
Qalıq əməli|Bölgü üsullarını eyni girişlə ölç.
Sharding müxtəlif məlumatların ayrı qovşaqlarda saxlanmasıdır. Hash qarışdırır, range ardıcıl aralıq oxusunu asanlaşdırır.
Shard key sorğunun ünvanını təyin edən sahədir. Consistent hashing açarı halqada növbəti sahibə verir. Rebalancing zamanı yeni qovşaq öz hissəsini alır. Virtual qovşaqlar bölgünü hamarlaşdırır. Hot key tək populyar açardır. Qovşaq artırmaq onu bölmür.
açar>hash>sahib>köç
0…11, birbaşa qalıq|9 açar köçür|Yalnız 0,1,2 eyni yerdədir. Laboratoriya isə əvvəl hash tətbiq edir.
shard = il|Yeni yazılar bir nöqtədədir.|Qovşaqlar üzrə yazı sayını ölç.|Müştəri ID-si ilə böl, tarix üzrə lokal indeks qur.|Son ayın yükünü ayrıca sına.
Halqaya 60 əlavə et.|20,50,90 sahibləri və 10,45,55,75 açarları → yalnız 55 köçür.|Saat istiqamətində get.|50–60 intervalını yoxla.
Range seçiminin xərci?|Artan tarix son bölməni qızdıra bilər.|Böyük müştərini necə bölərsən?|Köç faizini iki üsulda hesablayıram.
A shard holds part of the data. A busy key can overload one shard.|Hər hissə məlumatın bir qismini saxlayır. Məşğul açar bir hissəni yükləyə bilər.
9/12 neçə faizdir?|75%|Dörddə üç.|25%|Qalan hissədir.
Modulo niyə çox köçürür?|Bölən dəyişir.|Qalıqlar dəyişir.|Açarlar silinir.|Açar saxlanır.
Aralıq oxusu üstünlükdür.|Range|Qonşular yaxındır.|Təsadüfi bölgü|Çox hissə oxunar.
@@
3: 0 1 2 0 1 2 0 1 2 0 1 2
4: 0 1 2 3 0 1 2 3 0 1 2 3
@@
10 → 20
45 → 50
55 → 90 əvəzinə 60
75 → 90
1/4 = 25%`)
