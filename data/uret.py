"""Sentetik oturum üretici. Kural: riskli karar olasılığı lojistik bir formülden gelir, üstüne gürültü biner.
Bu veri boru hattını denemek içindir, gerçek oyuncu davranışını temsil etmez."""
import csv, sys
from pathlib import Path
import numpy as np
TOHUM, OTURUM = 42, 240
ALANLAR = ["oturum", "kaynak", "seviye", "sahne_no", "onceki_riskli", "gecen_sure_sn", "tereddut", "ipucu_sayisi", "riskli"]
YOL = Path(__file__).with_name("oturumlar.csv")

def uret():
    r = np.random.default_rng(TOHUM)
    for n in range(OTURUM):
        seviye, beceri, riskli_s, ipucu = int(r.random() < 0.4), r.normal(0, 0.8), 0, 0
        for sahne in (1, 2, 3):
            zorluk = -0.3 - 0.7 * seviye - beceri + 0.15 * (sahne - 1)
            sure = float(np.clip(r.gamma(4, 7) * (1 + 0.35 * max(0, zorluk + 1)), 3, 120))
            tereddut = int(min(10, r.poisson(max(0.3, 1.2 + 0.9 * zorluk))))
            ipucu += int(r.random() < 0.15 + 0.1 * (seviye == 0))
            z = zorluk + 0.55 * riskli_s + 0.35 * (tereddut - 1) + 0.012 * (sure - 30) - 0.3 * ipucu
            riskli = int(r.random() < 1 / (1 + np.exp(-z)))
            yield [f"s{n:03d}", "sentetik", seviye, sahne, riskli_s, round(sure, 1), tereddut, ipucu, riskli]
            riskli_s += riskli

if __name__ == "__main__":
    # Gerçek satırlara dokunmaz, yalnızca sentetik olanları yeniden üretir.
    gercek = [x for x in csv.DictReader(YOL.open(encoding="utf-8")) if x["kaynak"] == "gercek"] if YOL.exists() else []
    with YOL.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, lineterminator="\n"); w.writerow(ALANLAR); w.writerows([x[a] for a in ALANLAR] for x in gercek); w.writerows(uret())
    print(f"{len({x['oturum'] for x in gercek})} gerçek, {OTURUM} sentetik oturum", file=sys.stderr)
