// Metin denemesi (tur-8): ?ses=m|s|d. "|" telefonun geldiği an. m: müşterinin ağzından, s: dükkân sahibiyle sohbet, d: ne yaptığımızı düz anlatım.
const ORNEK="Ekrandaki örnek siteyi biz tasarladık. Size de yapalım mı?",ORNEKK="Ekrandaki örnek siteyi biz kodladık. Size de yapalım mı?",SIZE="Size de böyle bir site yapalım mı?";
const SES={
 "b-restoran":{y:ORNEK,m:"“Akşama burger mi yesek?”|“Dur, menüye bakayım.”",s:"Burger tamam.|Bir de menüsü telefonda böyle açılsın.",d:"Burgerci için örnek bir site yaptık.|Menüsü böyle açılıyor."},
 "b-emlak":{y:"Nexos Investment'ın sitesini biz yaptık. Size de yapalım mı?",m:"“Havuzlu bir ev bakıyoruz.”|“Fotoğrafları var mı?”",s:"Ev güzel, havuz güzel.|İnternette de böyle görünsün.",d:"Nexos Investment'ın sitesini yaptık.|Evlerini böyle gösteriyor."},
 "b-sigorta":{y:"Alp&nbsp;Sigorta'nın sitesini biz yaptık. Size de yapalım mı?",m:"“Kasko haftaya bitiyor.”|“Şuradan bir teklif alayım.”",s:"Kasko yenilemek kimsenin aklında değil.|Aklına gelince sizi bulsun.",d:"Alp Sigorta'nın sitesini yaptık.|Teklif böyle isteniyor."},
 "b-mobilya":{y:ORNEK,m:"“Bunu kim yapmış?”|“Başka işleri de var mı?”",s:"Bu kadar emek var.|Atölyeye gelmeyen de görsün.",d:"Mobilyacı için örnek bir site yaptık.|İşler böyle görünüyor."},
 "b-kuyumcu":{y:ORNEKK,m:"“Yıl dönümü yaklaşıyor.”|“Şu yüzüğe bir baksana.”",s:"Dükkâna gelen görüyor.|Gelmeyen de telefondan baksın.",d:"Kuyumcu için örnek bir site kodladık.|Yüzük böyle duruyor."},
 "b-kahve":{y:ORNEKK,m:"“Geçen içtiğimiz kahve güzeldi.”|“Neydi adı, bir bakayım.”",s:"Kokusunu internete koyamıyoruz.|Gerisini koyarız.",d:"Kahveci için örnek bir site kodladık.|Kahveler böyle duruyor."},
 "b-film":{y:ORNEKK,m:"“Bir tanıtım filmi lazım.”|“Eski işlerini görelim.”",s:"O kadar uğraştınız, çektiniz.|Klasörde kalmasın.",d:"Film ekibi için örnek bir site kodladık.|İşler böyle izleniyor."},
 "b-gida":{y:ORNEKK,m:"“Süt ürünleri için firma arıyoruz.”|“Bunların neleri varmış?”",s:"Üretmesi sizden.|İnternette göstermesi bizden.",d:"Süt ürünleri için örnek bir site kodladık.|Ürünler böyle görünüyor."},
 "b-danisman":{y:ORNEKK,m:"“Anlattıkları mantıklı.”|“Sitelerine de bakalım.”",s:"Toplantıda güzel anlattınız.|Siteniz de böyle anlatsın.",d:"Danışmanlık firması için örnek bir site kodladık.|İşi böyle anlatıyor."}};
