---
library_name: onnx
tags: [tabular-classification, onnx, sklearn]
---
# Gece Nöbeti: riskli karar tahmini

**Amaç:** "Gece Nöbeti" oyununda oyuncunun o sahnede riskli kararı verme olasılığını tahmin eder. Eşik geçilirse oyun ipucu açar ve süre sayacını kaldırır.

**Model:** ölçekleme ve lojistik regresyon, ONNX (opset 17). Girdi `X`: `[n, 6]` float32, sıra `config.json` içindeki `ozellikler`. Çıktı `probabilities[:, 1]`.

**Veri:** 240 oturum, 720 karar. **Tamamı sentetik**, `data/uret.py`, tohum 42. Gerçek oturum: 0.

| Ölçü (oturuma göre ayrılmış test, 180 karar) | Değer | Kabul eşiği |
|---|---|---|
| ROC AUC | 0,715 | 0,70 |
| Duyarlılık (karar eşiği 0,40) | 0,747 | 0,60 |
| Kesinlik | 0,602 | yok |

**Sınırlar**

- Model, sentetik veriyi üreten formülü öğrendi. Bu sayılar gerçek oyuncularda ne olacağını göstermez.
- AUC eşiği az farkla geçildi. Yardım edilen 10 oyuncudan yaklaşık 4'ü aslında güvenli kararı verecekti; burada bedeli fazladan bir ipucudur.
- `tereddut` fareyle veya klavyeyle ölçülür, dokunmatik ekranda çoğunlukla 0 kalır.

**Kullanılmamalı:** öğrenci notlandırma, işe alım, kişi değerlendirme, gerçek klinik karar.
