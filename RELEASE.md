# v2.0

**Değişen:** uyum artık yalnızca seviyeye değil, oyuncunun davranışına bağlı. v1.0'da sabit kural vardı (`git tag v1.0`).

| | |
|---|---|
| Kod | `git tag v2.0` |
| Model | `model/model.onnx`, şimdilik uygulamayla birlikte sunuluyor |
| Hugging Face commit'i | _yükleyince eklenecek_ |

## Hugging Face'e yükleme

```bash
pip install huggingface_hub && hf auth login
hf repo create gece-nobeti && hf upload <kullanici>/gece-nobeti model .
```

Dönen commit kimliğiyle `src/model.js` içindeki `MODEL_KOK` değerini `https://huggingface.co/<kullanici>/gece-nobeti/resolve/<commit>/` yap. `main` yazılmaz: yeni bir yükleme, yayındaki uygulamayı habersizce değiştirir.

## Geri alma

1. **Model bozuksa:** `MODEL_KOK` önceki commit'e döner, uygulama yeniden yayınlanır.
2. **Model hiç açılmıyorsa:** bir şey yapmaya gerek yok, oyun v1 kurallarına kendiliğinden döner.
3. **v2 tümden sorunluysa:** `git revert` ile v1.0 davranışına dönülür.

## Güvenle devreye alma

| Aşama | Bu projede nasıl | Geçme koşulu |
|---|---|---|
| Shadow | v2 olasılığı hesaplar ama oyunu değiştirmez; tahmin ve gerçek karar yan yana kaydedilir | 50 oturumda AUC ≥ 0,70 |
| Canary | rastgele oturum kimliğinin son hanesine göre oturumların yaklaşık %5'inde yardım açılır | oyunu yarıda bırakma oranı artmaz |
| Aşamalı | %25, %50, %100 | her adımda aynı iki ölçü |

Bu üç aşama plandır, kodda henüz yok.

## Model nerede çalışmalı?

| | Tarayıcı (seçilen) | Telefona gömülü | Kendi sunucusu |
|---|---|---|---|
| İnternet ve gecikme | İlk açılışta çalışma dosyası iner (yaklaşık 11 MB), sonra ağ gerekmez | Hep çevrimdışı çalışır | Her tahminde ağ gecikmesi |
| Veri cihazdan çıkar mı? | Hayır | Hayır | Evet, aydınlatma metni gerekir |
| Model gizli kalır mı? | Hayır, herkes indirebilir | Kısmen, paketten çıkarılabilir | Dosya gizli, ama istek-yanıtla davranışı taklit edilebilir |

**Karar:** tarayıcı. Oyuncu davranışını sunucuya taşımak için gerekçe yok ve modelin gizli kalması gerekmiyor. Kabul edilen bedel ilk açılıştaki 11 MB: altı katsayılık bir model için ağır, ödev ONNX çıkarımı istediği için seçildi.
