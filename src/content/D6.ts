import {lesson} from '../data/lesson'
export default lesson('D6',String.raw`Lokal paket şlüzə nə vaxt gedir?
IP ünvanı|Alt şəbəkəni hesabla.
Subnet ünvan aralığıdır. DHCP klientə ünvan və şlüz verə bilər. ARP lokal IPv4 növbəti keçid ünvanını MAC-a çevirir.
NAT ünvanı və bəzən portu dəyişir. CDN məzmunu yaxın qovşaqdan verir. TCP flow control qəbul buferini, congestion control isə şəbəkəni qoruyur. Uçuşdakı məlumat hər iki hədlə məhdudlaşır.
DHCP>marşrut>ARP>şlüz|DHCP şəbəkə ayarlarını verir. Nümunədə host 192.168.1.5/24 ünvanını alır.|192.168.2.6 üçün ilk 24 bit uyğun gəlmir. Daha xüsusi marşrut yoxdursa şlüz seçilir.|ARP lokal şlüzün IPv4 ünvanına uyğun MAC ünvanını tapır. Uzaq hostun MAC ünvanı lazım deyil.|Kadr şlüzə gedir. IP paketinin təyinatı hələ də uzaq hostdur.
192.168.1.5/24 və 192.168.2.6|Şlüz|İlk 24 bit fərqlidir. Standart birbaşa /24 marşrutunu götürürük.
Uzaq serverin MAC-ını ARP ilə axtar|Cavab yoxdur.|Şəbəkə prefiksini yoxla.|Şlüzün MAC-ını tap.|Eyni və ayrı /24 sına.
Göndərilə bilən əlavə həcmi tap.|rwnd 8 KB, cwnd 5 KB, uçuşda 3 KB → 2 KB. Mənfi olmasın.|Kiçik həddi seç.|Uçuşdakını çıx.
Niyə sürətli klientdə də sürət azalır?|Şəbəkə tıxacı cwnd-i azalda bilər.|CDN nəyi dəyişir?|İki pəncərədən büdcə çıxarıram.
Flow control protects the receiver. Congestion control protects the network.|Axın nəzarəti qəbul edəni, tıxac nəzarəti şəbəkəni qoruyur.
2.6 lokaldır?|Xeyr|Üçüncü oktet ayrıdır.|Bəli|/24 ilk üç oktetdir.
ARP niyə şlüzə?|Növbəti keçiddir.|Lokal çatdırılma.|DNS əvəzidir.|Ad həll etmir.
Statik şəkillər uzaqdır.|CDN|Yaxın surət.|Yalnız NAT|Məsafə azalmır.
@@
192.168.1.5 AND 255.255.255.0 → 192.168.1.0
192.168.2.6 AND 255.255.255.0 → 192.168.2.0
@@
max(0, min(8,5) − 3) = 2 KB`)
