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
