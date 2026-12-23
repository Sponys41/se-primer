// Veri toplama kipi (?veri=1). Yalnızca oyuncunun tarayıcısında tutulur, dosyayı oyuncu kendisi indirir.
export const ALANLAR = ['oturum', 'kaynak', 'seviye', 'sahne_no', 'onceki_riskli', 'gecen_sure_sn', 'tereddut', 'ipucu_sayisi', 'riskli'];
export const oturumKimligi = () => 'g' + [...crypto.getRandomValues(new Uint8Array(5))].map((b) => b.toString(16).padStart(2, '0')).join('');
export function ozellikler(d, gecen, tereddut) {
  return { seviye: d.profil.seviye === 'deneyimli' ? 1 : 0, sahne_no: d.sahne + 1, onceki_riskli: d.kararlar.filter((k) => !k.guvenli).length, gecen_sure_sn: Math.min(120, Math.round(gecen * 10) / 10), tereddut: Math.min(10, tereddut), ipucu_sayisi: d.ipucuSayisi };
}
export const csv = (l) => [ALANLAR.join(','), ...l.map((x) => ALANLAR.map((a) => x[a]).join(','))].join('\n') + '\n';
