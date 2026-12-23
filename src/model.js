// Tarayıcıda ONNX çıkarımı. Yüklenemezse null döner ve oyun v1 kurallarıyla sürer.
const SURUM = '1.22.0';
export const ORT_KOK = `https://cdn.jsdelivr.net/npm/onnxruntime-web@${SURUM}/dist/`;
// Hugging Face'e yükledikten sonra commit'e sabitlenmiş adresi yaz:
// https://huggingface.co/<kullanici>/<repo>/resolve/<commit>/
export const MODEL_KOK = 'model/';
export async function modelYukle({ ortKok = ORT_KOK, modelKok = MODEL_KOK } = {}) {
  try {
    const [ort, ayar] = await Promise.all([import(ortKok + 'ort.wasm.min.mjs'), fetch(modelKok + 'config.json').then((y) => (y.ok ? y.json() : Promise.reject(new Error('config'))))]);
    ort.env.wasm.wasmPaths = ortKok; ort.env.wasm.numThreads = 1;
    const oturum = await ort.InferenceSession.create(modelKok + 'model.onnx');
    return { ayar, async olasilik(ozellik) { // sözleşme: sıra config.json'dan gelir
      const v = Float32Array.from(ayar.ozellikler, (a) => { if (!Number.isFinite(ozellik[a])) throw new Error(`Eksik özellik: ${a}`); return ozellik[a]; });
      return (await oturum.run({ [ayar.girdi]: new ort.Tensor('float32', v, [1, v.length]) }))[ayar.cikti].data[1];
    } };
  } catch (h) { console.warn('Model yüklenemedi, v1 kurallarıyla devam:', h.message); return null; }
}
