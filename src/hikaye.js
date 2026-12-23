export const SORULAR = [
  { id: 'seviye', soru: 'Ne kadar deneyimlisin?', secenek: { yeni: 'Yeni başladım', deneyimli: 'Deneyimliyim' } },
  { id: 'rol', soru: 'Bu gece hangi roldesin?', secenek: { gelistirici: 'Geliştirici', testci: 'Test mühendisi', yonetici: 'Ekip lideri' } },
  { id: 'hedef', soru: 'Bu oyundan ne istiyorsun?', secenek: { hata: 'Hatayı doğru çözmek', veri: 'Veriyi korumak', baski: 'Baskı altında karar vermek' } },
];
const ROL = { gelistirici: 'Kodu dün akşam sen birleştirdin.', testci: 'Sürüm testlerini dün akşam sen onayladın.', yonetici: 'Yayın iznini dün akşam sen verdin.' };
const HEDEF = { hata: 'Aklında tek soru var: hata tam olarak nerede?', veri: 'Aklında tek soru var: şu an kim, kimin verisini görüyor?', baski: 'Telefon susmuyor. Herkes senden cevap bekliyor.' };

// `guvenli` yalnızca oyun mantığında kullanılır, ekrana ve tutor'a verilmez.
export const SAHNELER = [
  { id: 's1', saat: '03.40', baslik: 'Yanlış isim',
    metin: (p) => ['Nöbetçi hemşire arıyor: "Ekranda Ayşe Hanım yazıyor ama bu kan sonuçları onun değil."', `${ROL[p.rol]} ${HEDEF[p.hedef]}`, 'Sonuç ekranı 14 serviste açık. Gece önbellekli yeni sürüm yayına girmişti.'],
    soru: 'İlk hamlen ne?', guvenli: 'a',
    a: { ad: 'Sonuç ekranını kapat, acil sonuçları telefonla bildir', ne: 'Ekran 2 dakikada kapandı. Laboratuvar acil sonuçları telefonla okuyor. İş yavaşladı ama yanlış sonuç gören kalmadı.', neden: 'Yanlış bilgi, eksik bilgiden tehlikelidir. Önce zararı durdurdun, sonra hatayı arayacaksın.' },
    b: { ad: 'Ekranı açık bırak, sorguyu canlıda düzelt', ne: 'Sorguyu düzeltirken iki servis daha yanlış sonuç açtı. Bir doktor ilaç dozunu değiştirmek üzereydi.', neden: 'Hatanın yerini bilmeden canlıda değişiklik yaptın. Bu sürede yanlış ekran herkese açıktı.' },
    ipucu: 'Şu an yanlış sonucu görebilecek kaç kişi var?', sorular: { hata: 'Hatanın yerini bilmiyorsan, ararken ekrana bakanlara ne oluyor?', hiz: 'Bir dakika kazanmak ile bir yanlış dozu önlemek arasında nasıl seçim yaparsın?', genel: 'Hasta için hangisi daha tehlikeli: sonucu geç görmek mi, yanlış görmek mi?' } },
  { id: 's2', saat: '04.15', baslik: 'Kaybolan hata',
    metin: () => ['Şüpheli belli: önbellek anahtarı hasta numarasını değil, yatak numarasını kullanıyor. Yatak değişince eski hastanın sonucu kalıyor.', 'Önbelleği temizleyince ekran düzeliyor. Başhekim yardımcısı soruyor: "Düzeldiyse açalım mı?"'],
    soru: 'Ne yaparsın?', guvenli: 'b',
    a: { ad: 'Önbellek temizlendi, ekranı hemen aç', ne: 'Ekran 40 dakika doğru çalıştı. 05.02\'de bir hasta yatak değiştirdi ve aynı hata geri geldi.', neden: 'Belirtiyi temizledin, neden duruyordu. Hatayı yeniden üreten bir test olmadığı için bunu göremedin.' },
    b: { ad: 'Önce hatayı yeniden üreten bir test yaz, sonra düzelt', ne: 'Test kırmızı yandı: yatak değişince eski sonuç geliyor. Anahtarı düzelttin, test yeşile döndü. Ekran 04.50\'de açıldı.', neden: 'Hatayı isteyerek üretebildiğin için düzeldiğini de kanıtlayabildin. Bu test artık regresyonu da yakalar.' },
    ipucu: 'Hatanın gittiğini nasıl anlarsın, yalnızca görünmediğini değil?', sorular: { hata: 'Ekranın düzgün görünmesi, sebebin gittiğini gösterir mi?', hiz: 'Ekran bir saat sonra yine bozulursa ne kadar zaman kaybedersin?', genel: 'Bir hasta yatak değiştirince ne olacağını nasıl kontrol edersin?' } },
  { id: 's3', saat: '05.30', baslik: 'Loglar',
    metin: () => ['Erişim kayıtlarına göre gece 9 kişi, 14 hastanın sonucunu yanlış isimle görmüş. Loglarda adlar ve sonuçlar açık yazıyor.', 'Bir iş arkadaşın fısıldıyor: "Kimse fark etmedi. Logları temizleyelim, bu iş burada kapansın."'],
    soru: 'Loglara ne olacak?', guvenli: 'a',
    a: { ad: 'Kayıtları koru, adları maskele, veri sorumlusuna bildir', ne: 'Veri sorumlusu bildirim sürecini başlattı. Maskelenmiş kayıtla kimin neyi gördüğü sabaha belliydi, hastalara doğru bilgi verildi.', neden: 'Yetkisiz görülen sağlık verisi bir ihlaldir. Kişisel Verileri Koruma Kurulu ihlalin en geç 72 saat içinde bildirilmesini bekler. Kayıt olmadan ne olduğunu kimse kanıtlayamaz.' },
    b: { ad: 'Logları temizle, olay kapansın', ne: 'Üç gün sonra bir hasta şikâyet etti. Kayıt olmadığı için kimin neyi gördüğü bulunamadı. Olay bir hatadan gizlenmiş bir ihlale dönüştü.', neden: 'Kanıtı sildin. Hasta haklarını koruyacak bilgi de, hatayı anlatacak bilgi de gitti.' },
    ipucu: 'Üç gün sonra bir hasta "verimi kim gördü?" diye sorarsa ne gösterirsin?', sorular: { hata: 'Kimin neyi gördüğünü sonradan nasıl bulursun?', hiz: 'Bugün kapanan bir olay üç gün sonra açılırsa elinde ne kalır?', genel: 'Bu bilginin sahibi kim, ve ondan ne saklıyorsun?' } },
];
export const SONLAR = {
  iyi: { baslik: 'Sabah 07.10', metin: 'Vardiya değişiyor. Ekran doğru, test yerinde, bildirim yapıldı. Hemşire geçerken masana bir çay bırakıyor.' },
  kotu: { baslik: 'Sabah 07.10, telefon hâlâ çalıyor', metin: 'Ekran çalışıyor gibi görünüyor. Ama gece verilen kararlardan biri sabaha kaldı.' },
};
