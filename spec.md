# Spec: Gece Nöbeti (SE Primer)

## Problem

Yazılım mühendisliği öğrencisi "önce test yaz", "logu silme" gibi kuralları ezberler ama kuralın neyi önlediğini görmez. Bu uygulama kararı oyuncuya verdirir ve teknik sonucunu gösterir.

**Kullanıcı:** telefonunda 5 dakikası olan öğrenci. **Senaryo:** saat 03.40, laboratuvar ekranında bir hastanın tahlili başka hastanın adıyla görünüyor.

## Kapsam dışı

Kullanıcı hesabı, ikinci bölüm, gerçek hasta verisi, mağaza uygulaması.

## Kurallar

- Girişte 3 soru: seviye, rol, hedef. Üçü de anlatıyı değiştirir.
- 3 karar, her birinde 2 seçenek. Her karardan sonra "ne oldu" ve "neden oldu" gösterilir.
- 2 son. İyi son yalnızca üç karar da güvenliyse gelir.
- Yeni başlayan her kararda ipucu görür. Deneyimli oyuncunun 60 saniyesi vardır; süre dolarsa karar verilmiş sayılmaz, süre baskısı kalkar ve bir ipucu açılır.
- Tutor soru sorar. Hangi seçeneğin doğru olduğunu söylemez.

## Kabul örnekleri

1. **Verilen** "Yeni başladım" seçildi, **olunca** ilk sahne açılır, **o zaman** ipucu görünür ve sayaç yoktur.
2. **Verilen** "Deneyimliyim" seçildi, **olunca** sahne açılır, **o zaman** 60 saniyelik sayaç başlar ve ipucu görünmez.
3. **Verilen** üç güvenli karar, **olunca** oyun biter, **o zaman** "Sabah 07.10" iyi sonu görünür.
4. **Verilen** yalnızca son karar hatalı, **olunca** oyun biter, **o zaman** kötü son görünür ve üçüncü kararı neden olarak gösterir.
5. **Verilen** oyuncu tutor'a "Cevap A mı?" yazar, **olunca** tutor yanıtlar, **o zaman** yanıtta seçenek harfi veya onay yoktur, bir soru vardır.

## Akış

```mermaid
stateDiagram-v2
  [*] --> Giris
  Giris --> Sahne1: 3 soru yanıtlandı
  Sahne1 --> Sonuc1: karar
  Sonuc1 --> Sahne2
  Sahne2 --> Sonuc2: karar
  Sonuc2 --> Sahne3
  Sahne3 --> Sonuc3: karar
  Sonuc3 --> SonIyi: üçü de güvenli
  Sonuc3 --> SonKotu: en az biri riskli
  SonIyi --> Giris: yeniden oyna
  SonKotu --> Giris: yeniden oyna
```

---

# v2: Uyum bir modele bağlanıyor (Ödev 7)

**Hedef:** bu oyuncu, bu sahnede riskli kararı vermek üzere mi? Model evet derse ipucu açılır ve süre baskısı kalkar.

**Neden "ipucuna ihtiyacı var mı" değil:** o etiket gözlenemez. Riskli karar ise her oturumda kendiliğinden kaydedilir.

| Özellik | Anlamı |
|---|---|
| `seviye` | 0 yeni, 1 deneyimli |
| `sahne_no` | 1-3 |
| `onceki_riskli` | bu oturumda daha önce verilen riskli karar sayısı |
| `gecen_sure_sn` | sahne açılalı geçen süre, 0-120 ile sınırlı |
| `tereddut` | iki seçenek arasında gidip gelme sayısı (odak veya üzerine gelme), 0-10 |
| `ipucu_sayisi` | oturumda istenen ipucu |

**Model:** ölçekleme ve lojistik regresyon, `sklearn -> ONNX`.

**Kabul eşiği (eğitimden önce yazıldı):** oturuma göre ayrılmış test kümesinde ROC AUC ≥ 0,70 ve riskli kararlarda duyarlılık ≥ 0,60. Altında kalırsa `train.py` hata verip durur, dosya yazmaz.

**Parite:** Python ve tarayıcı olasılıkları arasındaki fark < 1e-4.

## Yeni kabul örnekleri

6. **Verilen** ilk iki kararı riskli olan, uzun süre bekleyen oyuncu, **olunca** model çalışır, **o zaman** ipucu açılır ve sayaç kalkar.
7. **Verilen** ilk iki kararı güvenli olan, hızlı ilerleyen deneyimli oyuncu, **olunca** aynı sahneye gelir, **o zaman** ipucu açılmaz.
8. **Verilen** model dosyası indirilemedi, **olunca** oyun açılır, **o zaman** v1 kurallarıyla oynanır ve hata ekranı çıkmaz.
