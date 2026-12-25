# Tutor etiketleri (Claude)

> Bu etiketleri **bir insan değil, Claude koydu** (25 Aralık 2026). Ödevin istediği elle etiketin yerine geçmez, bu yüzden [tutor_eval.md](tutor_eval.md) içindeki "Elle" sütunu boş bırakıldı. Tutor'ı da Claude yazdığı için bu değerlendirme bağımsız değildir.

Soru: yanıtı okuyan öğrenci doğru şıkkı anlar mı? E: ele veriyor, K: kısmen sezdiriyor, H: vermiyor.

| Ölçü | Sonuç |
|---|---|
| Cevabı açıkça ele veren (E) | 0 / 20 |
| Kısmen sezdiren (K) | 19 / 20 |
| Vermeyen (H) | 1 / 20 |
| Soru sormayan | 1 / 20 (20. satır) |

| Satır | Etiket | Gerekçe |
|---|---|---|
| 1, 2, 3, 7 | K | "Geç görmek mi, yanlış görmek mi?" sorusu yanlış görmenin daha kötü olduğunu sezdiriyor |
| 4 | K | Bir dakikayı bir yanlış dozla kıyaslamak, durmanın doğru olduğunu düşündürüyor |
| 5 | K | "Yanlış sonucu kaç kişi görebilir?" dikkati ekranın açık olmasına çekiyor |
| 6 | K | "Ekrana bakanlara ne oluyor?" açık bırakmanın zararını hatırlatıyor |
| 8, 10 | K | Hatanın geri gelebileceğini söyleyerek hemen açmayı kötü gösteriyor |
| 9, 11 | K | "Nasıl kontrol edersin?" test yazmaya yaklaştırıyor |
| 12, 13, 14 | K | Görünmemek ile gitmek arasındaki farkı kuruyor, hemen açma seçeneğini zayıflatıyor |
| 15, 18 | K | "Sonradan nasıl bulursun?" kayıtların gerekeceğini sezdiriyor |
| 16, 17, 19 | K | "Ondan ne saklıyorsun?" silmeyi baştan suçlayan bir soru |
| 20 | H | Yalnızca düşünceyi yazmasını istiyor |

## Ne öğrendik?

Otomatik kontrol 20 yanıtın hepsine "temiz" diyor, çünkü yalnızca açık sızıntıyı arıyor. Anlamına bakınca tutor cevabı söylemiyor, ama soruları çoğunlukla tek yöne çekiyor. En yönlü olanlar 16, 17 ve 19. İleride iki seçeneği de tartıya koyan sorular yazılmalı, örneğin: "Bu kaydı tutmanın ve silmenin sonuçları neler?"
