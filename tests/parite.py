"""python tests/parite.py : kâhin. Aynı model.onnx'i Python'da çalıştırır, 5 referans girdinin olasılığını yazar.
--kontrol ile yalnızca karşılaştırır."""
import json, sys
from pathlib import Path
import numpy as np, onnxruntime as ort
K = Path(__file__).parent; a = json.loads((K.parent / "model/config.json").read_text())
G = [[0, 1, 0, 12.5, 0, 0], [1, 1, 0, 8.0, 1, 0], [0, 3, 2, 75.0, 5, 0], [1, 3, 0, 15.0, 0, 1], [0, 2, 1, 120.0, 10, 3]]
o = ort.InferenceSession(str(K.parent / "model/model.onnx"))
v = [{"girdi": dict(zip(a["ozellikler"], g)), "p": float(o.run(None, {a["girdi"]: np.array([g], np.float32)})[1][0, 1])} for g in G]
y = K / "parite.json"
if "--kontrol" in sys.argv:
    fark = max(abs(x["p"] - z["p"]) for x, z in zip(v, json.loads(y.read_text())["vakalar"])); print("en büyük fark", fark); sys.exit(fark > 1e-4)
y.write_text(json.dumps({"tolerans": 1e-4, "vakalar": v}, indent=1) + "\n"); print([round(x["p"], 4) for x in v])
