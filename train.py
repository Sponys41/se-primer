"""python train.py : eğitir, ölçer, eşik geçilirse model/ klasörünü yazar. Aynı veriyle aynı sonucu verir."""
import csv, json, sys
from pathlib import Path
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score, roc_auc_score
from sklearn.model_selection import GroupKFold, GroupShuffleSplit
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

KOK, TOHUM = Path(__file__).parent, 42
OZELLIK = ["seviye", "sahne_no", "onceki_riskli", "gecen_sure_sn", "tereddut", "ipucu_sayisi"]
ESIK = {"auc": 0.70, "duyarlilik": 0.60}  # spec.md ile aynı


def model():
    return make_pipeline(StandardScaler(), LogisticRegression(random_state=TOHUM, max_iter=1000))


def veri():
    l = list(csv.DictReader((KOK / "data/oturumlar.csv").open(encoding="utf-8")))
    if any(x["kaynak"] not in ("gercek", "sentetik") for x in l):
        sys.exit("kaynak sütunu yalnızca gercek veya sentetik olabilir")
    return np.array([[float(x[o]) for o in OZELLIK] for x in l], np.float32), np.array([int(x["riskli"]) for x in l]), np.array([x["oturum"] for x in l]), np.array([x["kaynak"] for x in l])


def kapi(metrik):
    return [f"{k} {metrik[k]:.3f} < {e}" for k, e in ESIK.items() if metrik[k] < e]


def main():
    X, y, grup, kaynak = veri()
    # Aynı oturum hem eğitimde hem testte olamaz.
    egit, test = next(GroupShuffleSplit(1, test_size=0.25, random_state=TOHUM).split(X, y, grup))
    # Karar eşiği testte değil, eğitim kümesinin içinde çapraz doğrulamayla seçilir: duyarlılığı en az 0,70 yapan en yüksek değer.
    p = np.zeros(len(egit))
    for a, b in GroupKFold(5).split(X[egit], y[egit], grup[egit]):
        p[b] = model().fit(X[egit][a], y[egit][a]).predict_proba(X[egit][b])[:, 1]
    karar = max(round(t, 2) for t in np.arange(0.05, 0.95, 0.01) if recall_score(y[egit], p >= t) >= 0.70)
    m = model().fit(X[egit], y[egit])
    pt = m.predict_proba(X[test])[:, 1]
    metrik = {"auc": float(roc_auc_score(y[test], pt)), "duyarlilik": float(recall_score(y[test], pt >= karar)), "kesinlik": float(precision_score(y[test], pt >= karar)), "test_satir": int(len(test)), "test_riskli_oran": float(y[test].mean())}
    print(json.dumps(metrik, indent=1))
    if h := kapi(metrik):
        sys.exit("EŞİK GEÇİLEMEDİ, model yazılmadı: " + "; ".join(h))

    import onnxruntime as ort
    from skl2onnx import to_onnx
    onx = to_onnx(m, X[:1], options={"zipmap": False}, target_opset=17)
    fark = float(np.abs(ort.InferenceSession(onx.SerializeToString()).run(None, {"X": X})[1][:, 1] - m.predict_proba(X)[:, 1]).max())
    if fark > 1e-4:
        sys.exit(f"ONNX ile sklearn farkı büyük: {fark}")
    (KOK / "model").mkdir(exist_ok=True)
    (KOK / "model/model.onnx").write_bytes(onx.SerializeToString())
    oturum = {k: len(set(grup[kaynak == k])) for k in ("gercek", "sentetik")}
    (KOK / "model/config.json").write_text(json.dumps({"surum": "2.0", "ozellikler": OZELLIK, "siniflar": ["guvenli", "riskli"], "girdi": "X", "cikti": "probabilities", "karar_esigi": karar, "kabul_esigi": ESIK, "metrikler": metrik, "onnx_fark": fark, "oturum": oturum}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"yazıldı: karar eşiği {karar}, ONNX farkı {fark:.1e}, oturum {oturum}")


if __name__ == "__main__":
    main()
