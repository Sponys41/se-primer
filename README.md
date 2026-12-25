# Gece Nöbeti

Hastane yazılımında üç kararlık bir gece. Oyuncu karar verir, oyun teknik sonucunu gösterir. YZM301 Ödev 6 (SE Primer) ve Ödev 7 (The Primer v2).

- **Uygulama linki:** https://sponys41.github.io/se-primer/ · **Demo videosu:** _(eklenecek)_

```bash
npm start       # http://localhost:4210, bağımlılık yok
npm test
npm run eval    # tutor_eval.md üretir
npm install && npm run e2e     # Cypress, 10 senaryo
npm run video   # aynı senaryolar yavaşlatılmış, cypress/videos altında
```

## v2: oyuncuya uyan model

```bash
pip install -r requirements.txt
python data/uret.py && python train.py     # eğitir, eşik geçilmezse durur
python tests/parite.py --kontrol && python -m pytest -q tests/test_train.py
```

Model, oyuncunun riskli kararı vermek üzere olduğunu tahmin ederse ipucu açılır ve süre sayacı kalkar.

| Aynı sahne, riskli giden oyuncu | Aynı sahne, güvenli giden oyuncu |
|---|---|
| ![Yardım etti](ekranlar/4-model-yardim-etti.png) | ![Karışmadı](ekranlar/5-model-karismadi.png) |

Python ile tarayıcı arasındaki en büyük olasılık farkı 6e-8 (sınır 1e-4).

**Eksik: 15 gerçek oturum.** Şu an verinin tamamı sentetik, ödev bu durumda veri puanının yarısını veriyor. Toplamak için:

1. Uygulamayı `?veri=1` ile aç, 3 kişiye 5'er kez oynat (bu kipte model kapalıdır, etiketleri etkilemez).
2. Giriş ekranındaki **oturumu indir** düğmesiyle dosyayı al.
3. `python data/ekle.py gercek-oturumlar.csv && python train.py && python tests/parite.py`
4. `model/README.md` içindeki sayıları güncelle.

[data/SOZLUK.md](data/SOZLUK.md) · [model kartı](model/README.md) · [RELEASE.md](RELEASE.md) · [SINAV_TASARIMI.md](SINAV_TASARIMI.md)

## Belgeler

[spec.md](spec.md) · [DESIGN.md](DESIGN.md) · [tutor_eval.md](tutor_eval.md) · [tutor_etiket_claude.md](tutor_etiket_claude.md)

## Ürün kararı: yapmadığım 3 özellik

1. **Serbest sohbet eden LLM tutor:** cevabı ele vermeyeceğini garanti edemezdim, bu yüzden tutor hazır sorulardan seçer.
2. **Puan ve sıralama tablosu:** yüksek puan için doğru şıkkı ezberletir, oysa amaç sonucu görmek.
3. **Kayıt ve hesap:** beş dakikalık tek oturumluk oyunda kişisel veri toplamanın gerekçesi yok.

## Yapay zekâ beyanı

- Hikâye, kod ve testler Claude ile hazırlandı.
- Tutor eval'i bir hata yakaladı: ikinci sahnedeki soru, doğru seçeneğin sözcüklerini tekrar ediyordu. Kontrol gevşetilmedi, soru değiştirildi.
- `tutor_eval.md` içindeki **elle etiket sütunu boş**, bir insan etiketlemedi. Yerine geçmese de [Claude'un etiketleri](tutor_etiket_claude.md) ayrı dosyada: 0 açık sızıntı, 19 yanıt kısmen yönlendiriyor.
- Cypress bu ortamda kurulamadı. Aynı senaryolar Playwright ile gerçek tarayıcıda geçti (`tests/tarayici.mjs`), Cypress dosyaları henüz çalıştırılmadı.
- `SINAV_TASARIMI.md` bir taslaktır.
