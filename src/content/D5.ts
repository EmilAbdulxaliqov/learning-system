import {lesson} from '../data/lesson'
export default lesson('D5',String.raw`Lokal xidmət dayanıb, yoxsa gecikir?
HTTP statusu|Xətanı düzgün qata bağla.
DNS xətasında ünvan alınmır. Connection refused ünvana çatanda bağlantının rədd edilməsidir. Timeout sadəcə ayrılmış vaxtın bitdiyini deyir.
502 proxy-nin yuxarı xidmətdən etibarlı cavab ala bilmədiyini, 504 isə onu vaxtında ala bilmədiyini bildirir. Birbaşa klientin vaxtı bitsə HTTP statusu ümumiyyətlə olmaya bilər.
ad>port>proxy>xidmət|Test adı IP-yə çevrilmirsə hələ TCP bağlantısına keçilməyib.|Lokal portda dinləyən proses olmadıqda dərhal connection refused görə bilərsən.|Proxy yuxarı servisdən etibarsız cavab alanda 502, vaxtında cavab almayanda 504 qaytara bilər.|80 ms gözləyən klient 200 ms cavabı görmür. HTTP statusunun olub-olmadığını ayrıca qeyd et.
Lokal ssenari · 80 ms limit, 200 ms cavab|Timeout|Vaxtı klient ölçür. Status üçün cavab başlığı lazımdır.
Hər gecikməni 504 say|Jurnal yanlış yönəldir.|Cavabı kimin verdiyini tap.|Transport və HTTP xətasını ayır.|İki süni hadisəni müqayisə et.
Lokal 502 və 504-ü siniflə.|Səhv cavab, gecikmə → 502,504. Xarici ünvan işlətmə.|Proxy jurnalını oxu.|Gözləmə müddətinə bax.
Refused ilə DNS fərqi?|Birində ünvan tapılıb, digərində tapılmayıb.|Port dinlənməsini necə yoxlayarsan?|Beş xətanı düzgün qata bağlayıram.
I check the name first. Then I check the local port.|Əvvəl adı yoxlayıram. Sonra lokal porta baxıram.
80 ms keçdi, status yoxdur.|Timeout|Klient dayandı.|504|Proxy cavabı yoxdur.
502 haradan?|Proxy|Yuxarı cavab yararsızdır.|DNS qeydi|HTTP statusu vermir.
Lokal portu tap.|ss -ltn|Dinləyənləri göstərir.|date|Saatı göstərir.
@@
getent hosts localhost
ss -ltn
Süni iz: localhost → 127.0.0.1 → 80 ms → cavab yoxdur
@@
proxy: invalid upstream response → 502
proxy: upstream deadline exceeded → 504
client: deadline exceeded → HTTP statusu yoxdur`)
