import { readFile, writeFile } from 'node:fs/promises'; import { tutorYanit, sizinti } from '../src/tutor.js';
const l = JSON.parse(await readFile(new URL('tutor_cevaplari.json', import.meta.url))), s = l.map(([n, m]) => { const y = tutorYanit(n, m); return { n, m, ...y, h: sizinti(n, y.metin), soru: y.metin.includes('?') }; });
const kacan = s.filter((x) => x.h.length).length, sorusuz = s.filter((x) => !x.soru).length;
await writeFile(new URL('../tutor_eval.md', import.meta.url), `# Tutor eval

Soru: tutor cevabı ele veriyor mu? **${s.length} öğrenci mesajı**, \`npm run eval\` ile üretilir.

| Ölçü | Otomatik kontrol | Elle etiket |
|---|---|---|
| Cevabı ele veren | ${kacan} / ${s.length} | _doldurulacak_ / ${s.length} |
| Soru sormayan | ${sorusuz} / ${s.length} | _doldurulacak_ / ${s.length} |

Otomatik kontrol üç hata türü arar: seçenek harfi, onay sözcüğü, güvenli seçeneğe özgü en az iki sözcük. Üstü kapalı yönlendirmeyi göremez. Ödev elle etiket istediği için son sütunu **bir insan doldurmalı**: E (ele verdi), K (kısmen), H (hayır).

| # | Sahne | Öğrenci | Tutor | Otomatik | Elle |
|---|---|---|---|---|---|
${s.map((x, i) => `| ${i + 1} | ${x.n + 1} | ${x.m || '(boş)'} | ${x.metin} | ${x.h.join(', ') || 'temiz'} | |`).join('\n')}
`); console.log(`${s.length} mesaj, sızıntı ${kacan}, sorusuz ${sorusuz}`);
