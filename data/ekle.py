"""python data/ekle.py indirilen.csv [...] : oyundan inen gerçek oturumları doğrulayıp oturumlar.csv'ye ekler."""
import csv, re, sys
from uret import ALANLAR, YOL
SINIR = {"seviye": (0, 1), "sahne_no": (1, 3), "onceki_riskli": (0, 2), "gecen_sure_sn": (0, 120), "tereddut": (0, 10), "ipucu_sayisi": (0, 3), "riskli": (0, 1)}
l = list(csv.DictReader(YOL.open(encoding="utf-8"))); var = {(x["oturum"], x["sahne_no"]) for x in l}; yeni = []
for dosya in sys.argv[1:]:
    for x in csv.DictReader(open(dosya, encoding="utf-8")):
        if list(x) != ALANLAR or x["kaynak"] != "gercek" or not re.fullmatch(r"g[0-9a-f]{10}", x["oturum"]) or any(not a <= float(x[k]) <= b for k, (a, b) in SINIR.items()):
            sys.exit(f"{dosya}: geçersiz satır {x}")
        if (x["oturum"], x["sahne_no"]) not in var:
            var.add((x["oturum"], x["sahne_no"])); yeni.append(x)
with YOL.open("w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, ALANLAR, lineterminator="\n"); w.writeheader(); w.writerows(yeni + l)
print(f"{len(yeni)} satır eklendi, toplam gerçek oturum: {len({x['oturum'] for x in yeni + l if x['kaynak'] == 'gercek'})}")
