# Veri sözlüğü: `oturumlar.csv`

Her satır bir karar.

| Sütun | Birim | Anlamı |
|---|---|---|
| `oturum` | metin | rastgele oturum kimliği, kişiye bağlanamaz |
| `kaynak` | `gercek` / `sentetik` | satırın nereden geldiği |
| `seviye` | 0 / 1 | yeni / deneyimli |
| `sahne_no` | 1-3 | |
| `onceki_riskli` | adet | bu oturumdaki önceki riskli kararlar |
| `gecen_sure_sn` | saniye | sahne açılışından karara kadar, en çok 120 |
| `tereddut` | adet | seçenekler arasında gidip gelme, en çok 10 |
| `ipucu_sayisi` | adet | oturumda istenen ipucu |
| `riskli` | 0 / 1 | **hedef:** karar riskli miydi |

Ad, e-posta, cihaz bilgisi, konum ve tarih toplanmaz.
