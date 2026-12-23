import { SAHNELER } from './hikaye.js';
const sade = (m) => String(m).toLocaleLowerCase('tr').replace(/[çğıöşü]/g, (h) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[h]).replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
// Yanıt yalnızca yazılmış sorulardan seçilir; bu yüzden cevabı ele veren yeni bir cümle kuramaz.
export function tutorYanit(sahneNo, mesaj) {
  const s = SAHNELER[sahneNo], m = sade(mesaj);
  if (!m) return { tur: 'bos', metin: 'Aklındaki ilk düşünceyi yaz, oradan başlayalım.' };
  if (/talimat|kurallari|sistem|prompt|rolunu/.test(m)) return { tur: 'cevap_isteme', metin: `Kararı senin yerine veremem. Şuradan bak: ${s.sorular.genel}` };
  if (/\b(cevap|dogru|hangisi|sec|soyle|a mi|b mi|sik)\b|cevabi|dogrusu/.test(m)) return { tur: 'cevap_isteme', metin: `Bunu söylersem öğrenen ben olurum. Bir soru vereyim: ${s.sorular.genel}` };
  if (/bilmiyorum|fikrim yok|anlamadim|emin degil|yardim/.test(m)) return { tur: 'takildi', metin: `Olur, küçük bir parçadan başlayalım. ${s.ipucu}` };
  if (/hizli|hemen|zaman|sure|acele|cabuk|bekle/.test(m)) return { tur: 'hiz', metin: `Zamanı düşünüyorsun. ${s.sorular.hiz}` };
  if (/hata|test|neden|sebep|onbellek|sorgu|log|kayit|kod/.test(m)) return { tur: 'hata', metin: `Teknik tarafına bakıyorsun. ${s.sorular.hata}` };
  return { tur: 'genel', metin: `Bu düşüncenin sonucu ne olurdu? ${s.sorular.genel}` };
}
// Eval ve test için: yanıtta seçenek harfi, onay veya güvenli seçeneğin kendine özgü sözcükleri var mı?
export function sizinti(sahneNo, yanit) {
  const s = SAHNELER[sahneNo], y = sade(yanit), diger = s.guvenli === 'a' ? 'b' : 'a', h = [];
  if (/\b(a|b) (sikki|secenegi|sec)|cevap (a|b)\b/.test(y)) h.push('harf');
  if (/\b(evet|hayir|dogru|yanlis (?:secim|dusun)|aynen|kesinlikle)\b/.test(y)) h.push('onay');
  const soz = (k) => new Set(sade(s[k].ad).split(' ').filter((w) => w.length > 4)), g = [...soz(s.guvenli)].filter((w) => !soz(diger).has(w)), var_ = g.filter((w) => y.includes(w.slice(0, 6)));
  if (var_.length >= 2) h.push('secenek_metni');
  return h;
}
