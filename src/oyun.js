// Durum makinesi. Saf fonksiyon: aynı durum ve olay her zaman aynı sonucu verir.
import { SAHNELER, SORULAR } from './hikaye.js';
export const SURE_SN = 60;
export const ilk = () => ({ ekran: 'giris', profil: {}, sahne: 0, kararlar: [], ipucu: false, sureli: false, ipucuSayisi: 0 });
const sahneAc = (d, n) => ({ ...d, ekran: 'sahne', sahne: n, ipucu: d.profil.seviye === 'yeni', sureli: d.profil.seviye === 'deneyimli' });
export function gecis(d, o) {
  switch (`${d.ekran}:${o.tur}`) {
    case 'giris:cevap': { const s = SORULAR.find((x) => x.id === o.soru); return s && Object.hasOwn(s.secenek, o.deger) ? { ...d, profil: { ...d.profil, [o.soru]: o.deger } } : d; }
    case 'giris:basla': return SORULAR.every((s) => d.profil[s.id]) ? sahneAc(d, 0) : d;
    case 'sahne:ipucu': return d.ipucu ? d : { ...d, ipucu: true, ipucuSayisi: d.ipucuSayisi + 1 };
    case 'sahne:sure_doldu': return d.sureli ? { ...d, sureli: false, ipucu: true } : d;
    case 'sahne:karar': return o.secim === 'a' || o.secim === 'b' ? { ...d, ekran: 'sonuc', sureli: false, kararlar: [...d.kararlar, { sahne: SAHNELER[d.sahne].id, secim: o.secim, guvenli: SAHNELER[d.sahne].guvenli === o.secim }] } : d;
    case 'sonuc:devam': return d.sahne + 1 < SAHNELER.length ? sahneAc(d, d.sahne + 1) : { ...d, ekran: 'son' };
    case 'son:yeniden': return ilk();
    default: return d;
  }
}
export const sonuc = (d) => (d.kararlar.length === SAHNELER.length && d.kararlar.every((k) => k.guvenli) ? 'iyi' : 'kotu');
