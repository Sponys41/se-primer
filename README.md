# Gece Nöbeti

Hastane yazılımında üç kararlık bir gece. Oyuncu karar verir, oyun teknik sonucunu gösterir. YZM301 Ödev 6 (SE Primer) ve Ödev 7 (The Primer v2).

- **Uygulama linki:** _(eklenecek)_ · **Demo videosu:** _(eklenecek)_

```bash
npm start       # http://localhost:4210, bağımlılık yok
npm test
npm run eval    # tutor_eval.md üretir
npm install && npm run e2e     # Cypress, 10 senaryo
npm run video   # aynı senaryolar yavaşlatılmış, cypress/videos altında
```

[spec.md](spec.md) · [DESIGN.md](DESIGN.md) · [tutor_eval.md](tutor_eval.md)

## Ürün kararı: yapmadığım 3 özellik

1. **Serbest sohbet eden LLM tutor:** cevabı ele vermeyeceğini garanti edemezdim, bu yüzden tutor hazır sorulardan seçer.
2. **Puan ve sıralama tablosu:** yüksek puan için doğru şıkkı ezberletir, oysa amaç sonucu görmek.
3. **Kayıt ve hesap:** beş dakikalık tek oturumluk oyunda kişisel veri toplamanın gerekçesi yok.

## Yapay zekâ beyanı

- Hikâye, kod ve testler Claude ile hazırlandı.
- Tutor eval'i bir hata yakaladı: ikinci sahnedeki soru, doğru seçeneğin sözcüklerini tekrar ediyordu. Kontrol gevşetilmedi, soru değiştirildi.
- `tutor_eval.md` içindeki **elle etiket sütunu boş**. Onu bir insan doldurmalı.
- Cypress bu ortamda kurulamadı. Aynı senaryolar Playwright ile gerçek tarayıcıda geçti (`tests/tarayici.mjs`), Cypress dosyası henüz çalıştırılmadı.
