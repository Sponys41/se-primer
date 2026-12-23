import json, subprocess, sys
from pathlib import Path
KOK = Path(__file__).parents[1]; sys.path.insert(0, str(KOK))
import train
def test_ayni_oturum_iki_kumede_olmaz():
    X, y, g, _ = train.veri(); a, b = next(train.GroupShuffleSplit(1, test_size=0.25, random_state=42).split(X, y, g)); assert not set(g[a]) & set(g[b])
def test_esik_altinda_kapi_kapanir():
    assert train.kapi({"auc": 0.6999, "duyarlilik": 0.9}) and train.kapi({"auc": 0.9, "duyarlilik": 0.5999}); assert not train.kapi({"auc": 0.70, "duyarlilik": 0.60})
def test_kotu_veride_dosya_yazilmaz(tmp_path):
    (tmp_path / "data").mkdir(); (tmp_path / "train.py").write_text((KOK / "train.py").read_text())
    import numpy as np; l = (KOK / "data/oturumlar.csv").read_text().splitlines(); r = np.random.default_rng(0)
    (tmp_path / "data/oturumlar.csv").write_text("\n".join([l[0]] + [x.rsplit(",", 1)[0] + f",{r.integers(2)}" for x in l[1:]]))
    s = subprocess.run([sys.executable, "train.py"], cwd=tmp_path, capture_output=True, text=True); assert s.returncode and "EŞİK" in s.stderr and not (tmp_path / "model").exists()
def test_sozlesme():
    c = json.loads((KOK / "model/config.json").read_text()); assert c["ozellikler"] == train.OZELLIK and c["metrikler"]["auc"] >= c["kabul_esigi"]["auc"] and c["onnx_fark"] < 1e-4
