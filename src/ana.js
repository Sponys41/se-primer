import { SORULAR, SAHNELER, SONLAR } from './hikaye.js';
import { ilk, gecis, sonuc, SURE_SN } from './oyun.js';
import { tutorYanit } from './tutor.js';
import { modelYukle } from './model.js';
import { ozellikler, oturumKimligi, csv } from './kayit.js';
const kok = document.getElementById('kok'), el = (ad, oz = {}, ...c) => { const e = document.createElement(ad); for (const [k, v] of Object.entries(oz)) k in e ? (e[k] = v) : e.setAttribute(k, v); e.append(...c.flat().filter((x) => x != null && x !== false)); return e; }, p = (t, c = '') => el('p', { textContent: t, className: c });
const ayar = new URLSearchParams(location.search), veriKipi = ayar.has('veri'), KAYIT = 'gece-nobeti-kayit';
let d = ilk(), sohbet = [], sayac = null, model = null, acilis = 0, tereddut = 0, sonSecenek = null, oturum = oturumKimligi(), bekleyen = [];
const kayitlar = () => { try { return JSON.parse(localStorage.getItem(KAYIT)) ?? []; } catch { return []; } };
const olc = () => ozellikler(d, (Date.now() - acilis) / 1000, tereddut);
const bak = (k) => { if (sonSecenek && sonSecenek !== k) tereddut++; sonSecenek = k; };
async function modeleSor() { // ilk 6 saniyede sorulmaz: oyuncu metni okusun
  if (!model || d.ekran !== 'sahne' || d.yardim || Date.now() - acilis < 6000) return;
  const n = d.sahne, p = await model.olasilik(olc()).catch(() => 0);
  if (d.ekran === 'sahne' && d.sahne === n && p >= model.ayar.karar_esigi) git({ tur: 'model_yardim' });
}
function kararKaydet(k) { if (!veriKipi) return; bekleyen.push({ oturum, kaynak: 'gercek', ...olc(), riskli: k === SAHNELER[d.sahne].guvenli ? 0 : 1 }); if (bekleyen.length === SAHNELER.length) { try { localStorage.setItem(KAYIT, JSON.stringify([...kayitlar(), ...bekleyen])); } catch { /* depo doluysa oyun sürsün */ } bekleyen = []; } }
const git = (o) => { const e = d; d = gecis(d, o); if (d.ekran !== e.ekran || d.sahne !== e.sahne) { sohbet = []; ciz(true); } else ciz(); };

const EKRAN = {
  giris: () => [el('h1', { textContent: 'Gece Nöbeti' }), p('Saat 03.40. Hastanenin yazılımından bu gece sen sorumlusun. Üç karar vereceksin.', 'giris'),
    veriKipi && el('div', { className: 'ipucu', 'data-cy': 'veri' }, p('Veri toplama açık. Karar süren, tereddüdün, ipucu sayın ve kararın bu tarayıcıda saklanır. Adın veya cihaz bilgin alınmaz. İstemiyorsan sayfayı kapat.'), kayitlar().length > 0 && el('button', { className: 'hafif', 'data-cy': 'indir', textContent: `${kayitlar().length / SAHNELER.length} oturumu indir`, onclick: () => { const a = el('a', { href: URL.createObjectURL(new Blob([csv(kayitlar())], { type: 'text/csv' })), download: 'gercek-oturumlar.csv' }); a.click(); } })),
    ...SORULAR.map((s) => el('fieldset', {}, el('legend', { textContent: s.soru }), Object.entries(s.secenek).map(([k, ad]) => el('label', { className: 'sec' }, el('input', { type: 'radio', name: s.id, value: k, checked: d.profil[s.id] === k, 'data-cy': `${s.id}-${k}`, onchange: () => git({ tur: 'cevap', soru: s.id, deger: k }) }), el('span', { textContent: ad }))))),
    el('button', { className: 'ana', 'data-cy': 'basla', textContent: 'Nöbete başla', disabled: !SORULAR.every((s) => d.profil[s.id]), onclick: () => git({ tur: 'basla' }) })],
  sahne: () => { const s = SAHNELER[d.sahne]; return [ust(s), ...s.metin(d.profil).map((t) => p(t)), d.sureli && el('p', { className: 'sure', id: 'sure', 'data-cy': 'sure', role: 'timer' }), el('h2', { textContent: s.soru }),
    ['a', 'b'].map((k) => el('button', { className: 'karar', 'data-cy': `karar-${k}`, textContent: s[k].ad, onpointerenter: () => bak(k), onfocus: () => bak(k), onclick: () => { kararKaydet(k); git({ tur: 'karar', secim: k }); } })),
    d.ipucu ? el('p', { className: 'ipucu', 'data-cy': 'ipucu' }, el('b', { textContent: 'İpucu: ' }), s.ipucu) : el('button', { className: 'hafif', 'data-cy': 'ipucu-iste', textContent: 'İpucu göster', onclick: () => git({ tur: 'ipucu' }) }), d.yardim && el('p', { className: 'ipucu', 'data-cy': 'yardim' }, el('b', { textContent: 'Acele etme. ' }), s.sorular.genel), tutor()]; },
  sonuc: () => { const s = SAHNELER[d.sahne], k = d.kararlar.at(-1); return [ust(s), p(`Kararın: ${s[k.secim].ad}`, 'secilen'), el('h2', { textContent: 'Ne oldu?' }), el('p', { textContent: s[k.secim].ne, 'data-cy': 'ne' }), el('h2', { textContent: 'Neden oldu?' }), el('p', { textContent: s[k.secim].neden, 'data-cy': 'neden' }), el('button', { className: 'ana', 'data-cy': 'devam', textContent: d.sahne + 1 < SAHNELER.length ? 'Geceye devam et' : 'Sabahı gör', onclick: () => git({ tur: 'devam' }) })]; },
  son: () => { const t = sonuc(d), n = SONLAR[t]; return [el('h1', { textContent: n.baslik, 'data-cy': 'son', 'data-son': t }), p(n.metin, 'giris'), el('h2', { textContent: 'Gecenin dökümü' }), el('ol', { className: 'dokum' }, d.kararlar.map((k, i) => el('li', { className: k.guvenli ? 'iyi' : 'risk', 'data-cy': `dokum-${i + 1}` }, el('b', { textContent: k.guvenli ? 'Güvenli karar. ' : 'Riskli karar. ' }), SAHNELER[i][k.secim].neden))), el('button', { className: 'ana', 'data-cy': 'yeniden', textContent: 'Yeniden oyna', onclick: () => { oturum = oturumKimligi(); bekleyen = []; git({ tur: 'yeniden' }); } })]; },
};
const ust = (s) => el('header', {}, el('span', { className: 'saat', textContent: s.saat }), el('div', {}, el('h1', { textContent: s.baslik }), p(`Karar ${d.sahne + 1} / ${SAHNELER.length}`, 'k')));
function tutor() {
  const g = el('input', { id: 'mesaj', maxLength: 300, autocomplete: 'off', 'data-cy': 'tutor-girdi' });
  return el('section', { className: 'tutor' }, el('h2', { textContent: 'Tutor' }), p('Düşünceni yaz. Cevabı söylemez, seni düşündürecek bir soru sorar.', 'k'), el('div', { id: 'sohbet', 'aria-live': 'polite' }, sohbet.map((m) => p(m.metin, m.kim))), el('form', { onsubmit: (o) => { o.preventDefault(); const y = tutorYanit(d.sahne, g.value); if (g.value.trim()) sohbet.push({ kim: 'ben', metin: g.value.trim() }); sohbet.push({ kim: 'o', metin: y.metin }); ciz(); document.getElementById('mesaj').focus(); } }, el('label', { htmlFor: 'mesaj', textContent: 'Mesajın' }), el('div', {}, g, el('button', { textContent: 'Gönder', 'data-cy': 'tutor-gonder' }))));
}
let bitis = 0;
function ciz(yeni) {
  const odak = document.activeElement?.dataset?.cy;
  kok.className = d.ekran; kok.replaceChildren(...EKRAN[d.ekran]().flat().filter(Boolean));
  if (yeni) { acilis = Date.now(); tereddut = 0; sonSecenek = null; scrollTo(0, 0); kok.focus({ preventScroll: true }); if (d.sureli) bitis = Date.now() + SURE_SN * 1000; } else if (odak) document.querySelector(`[data-cy="${odak}"]`)?.focus();
  clearInterval(sayac); if (d.sureli) { tik(); sayac = setInterval(tik, 250); }
}
function tik() { const n = Math.ceil((bitis - Date.now()) / 1000), s = document.getElementById('sure'); if (n <= 0) git({ tur: 'sure_doldu' }); else if (s) s.textContent = `${n} saniyen var`; }
ciz(true);
setInterval(modeleSor, 1000);
// Veri toplarken model kapalıdır: kendi yardımı etiketleri etkilemesin.
if (!veriKipi) modelYukle({ ...(globalThis.TEST_ORT && { ortKok: globalThis.TEST_ORT }) }).then(async (m) => {
  model = m; document.documentElement.dataset.model = m ? 'hazir' : 'yok';
  if (ayar.has('parite') && m) { const v = await (await fetch('tests/parite.json')).json(); kok.after(el('pre', { 'data-cy': 'parite' }, await Promise.all(v.vakalar.map(async (x, i) => el('span', { 'data-cy': 'p', 'data-beklenen': x.p, textContent: await m.olasilik(x.girdi) + '\n' }))))); }
});
