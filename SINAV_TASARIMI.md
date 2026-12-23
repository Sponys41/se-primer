# Benimle uyumlanan bir vize sorusu

> Taslak. Yapay zekâ yazdı, düşünce egzersizi olduğu için kendi cümlelerimle yeniden yazmalıyım.

**Senaryo (10 dakika okuma):** Bir eczane uygulaması doz hesabını Java'dan Python'a taşıyor. Eski sistemin belgesi yok. 300 girdide iki sistem karşılaştırıldı: 297'si aynı, 3'ünde fark var. Farklardan biri 0,00003 mg, biri 5 mg, birinde eski sistem hata verip yenisi sonuç üretiyor.

**Soru:** Yarın yayın var. Üç farkın her biri için kararını ve gerekçeni yaz: yayını durdurur mu? Sonra şunu yanıtla: eski sistem 297 girdide yanlışsa bu test bunu yakalar mıydı?

**Uyum:** herkes aynı senaryoyu alır, son alt soru öğrencinin dönem içinde en çok zorlandığı kavramdan gelir (tolerans, kâhin veya regresyon).

| Ölçülen kavram | Ezberleyenin düşeceği tuzak |
|---|---|
| Hata toleransı | "Fark varsa hatadır" deyip 0,00003'ü de durdurmak |
| Test kâhini | Eski sistemi doğru kabul etmek |
| Karakterizasyon testi | Eski davranışı korumayı doğruluk sanmak |
| Doğrulama ve geçerleme | "İki sistem aynı" ile "doz doğru" arasındaki farkı görememek |
