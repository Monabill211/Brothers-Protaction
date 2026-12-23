const TEXT = {
  ar: {
    eyebrow: "شفافية كاملة في الخامات",
    title: "مقارنة أشهر خامات الـ 100% TPU المعتمدة عندنا",
    subtitle: "كل الأفلام عندنا أصلية ومضمونة ضد الاصفرار والتشقق، ومع خط Brothers Platinum بتاخد ميزة تغيير أي قطعة تتخدش مجاناً.",
    cols: ["الخط / البراند", "السماكة", "النانو والمعالجة", "الضمان الرسمي", "سياسة الحماية"],
    best: "الأقوى",
    rows: [
      ["Brothers Platinum TPU", "خط حصري بمواصفات Brothers", "8.5 – 10 mil (215 – 254 µm)", "مدعّم بطبقة نانو سيراميك 90%", "10 – 12 سنة (ضمان فروع مباشر)", "تغيير مجاني لأي قطعة تتخدش"],
      ["XPEL Ultimate / Stealth", "أمريكي — USA", "8 mil (203 µm)", "معالجة ذاتية سريعة بالحرارة", "5 – 10 سنين", "ضمان ضد الاصفرار والتقشير"],
      ["3M Scotchgard Pro", "أمريكي — USA", "8 mil (203 µm)", "مقاومة عالية للبقع والشمس", "10 سنين", "ضمان معتمد من الفروع"],
      ["HEXIS Bodyfence", "فرنسي — France", "8 mil (203 µm)", "طارد للمياه والأتربة بلمعة عالية", "10 سنين", "ضمان معتمد 10 سنين"],
      ["LLumar Valor / Platinum", "أمريكي — USA", "8 mil (203 µm)", "طبقة Tetrashield طاردة للمياه", "5 سنين", "ضمان ضد الاصفرار والتشقق"],
    ],
  },
  en: {
    eyebrow: "Full material transparency",
    title: "Comparing the leading 100% TPU films we offer",
    subtitle: "All our films are genuine and guaranteed against yellowing and cracking. With Brothers Platinum, any scratched panel is replaced for free.",
    cols: ["Line / Brand", "Thickness", "Nano & healing", "Official warranty", "Protection policy"],
    best: "Strongest",
    rows: [
      ["Brothers Platinum TPU", "Exclusive Brothers-spec line", "8.5 – 10 mil (215 – 254 µm)", "90% nano ceramic coating", "10 – 12 years (direct branch warranty)", "Free replacement of any scratched panel"],
      ["XPEL Ultimate / Stealth", "USA", "8 mil (203 µm)", "Fast heat self-healing", "5 – 10 years", "Against yellowing and peeling"],
      ["3M Scotchgard Pro", "USA", "8 mil (203 µm)", "High stain and sun resistance", "10 years", "Certified branch warranty"],
      ["HEXIS Bodyfence", "France", "8 mil (203 µm)", "Water and dust repellent, high gloss", "10 years", "Certified 10-year warranty"],
      ["LLumar Valor / Platinum", "USA", "8 mil (203 µm)", "Tetrashield water-repellent layer", "5 years", "Against yellowing and cracking"],
    ],
  },
};

export default function ComparisonTable({ lang = "ar" }: { lang?: "ar" | "en" | string }) {
  const t = TEXT[lang === "en" ? "en" : "ar"];

  return (
    <section className="cmp" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style>{css}</style>

      <span className="cmp-eyebrow">{t.eyebrow}</span>
      <h2 className="cmp-title">{t.title}</h2>
      <p className="cmp-sub">{t.subtitle}</p>

      <div className="cmp-box">
        <table>
          <thead>
            <tr>{t.cols.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {t.rows.map(([name, origin, thick, nano, warranty, policy], i) => (
              <tr key={name} className={i === 0 ? "cmp-best" : undefined}>
                <td data-label={t.cols[0]}>
                  <div>
                    <strong>{name}</strong>
                    {i === 0 && <span className="cmp-badge">{t.best}</span>}
                    <small>{origin}</small>
                  </div>
                </td>
                <td data-label={t.cols[1]}><bdi dir="ltr">{thick}</bdi></td>
                <td data-label={t.cols[2]}>{nano}</td>
                <td data-label={t.cols[3]} className="cmp-warranty">{warranty}</td>
                <td data-label={t.cols[4]} className="cmp-policy"><span>✓ {policy}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
.cmp { font-family: 'Cairo', sans-serif; font-weight: 600; width: 100%; box-sizing: border-box; background: #fff; padding: 64px max(16px, calc((100% - 1200px) / 2)); color: #111827; text-align: start; }
.cmp-eyebrow { color: #e3000f; font-size: 15px; font-weight: 800; }
.cmp-title { margin: 8px 0 12px; font-size: clamp(24px, 4vw, 38px); font-weight: 900; line-height: 1.3; }
.cmp-sub { max-width: 760px; margin: 0 0 32px; color: #6b7280; line-height: 1.8; }
.cmp-box {
  overflow: hidden; background: #fff; border: 1px solid #e5e7eb;
  border-radius: 24px; box-shadow: 0 12px 32px rgba(0,0,0,.06);
}
.cmp table { width: 100%; border-collapse: collapse; }
.cmp th, .cmp td { padding: 18px 20px; text-align: start; font-size: 15px; font-weight: 700; }
.cmp th { background: #f9fafb; color: #374151; font-size: 14px; font-weight: 900; }
.cmp td { border-top: 1px solid #e5e7eb; }
.cmp strong { font-size: 16px; font-weight: 900; }
.cmp small { font-weight: 600; display: block; margin-top: 4px; color: #6b7280; }
.cmp-best { background: #fff1f2; }
.cmp-title { color: #111827 !important; }
@media (min-width: 769px) { .cmp td bdi, .cmp strong { white-space: nowrap; } }
.cmp-badge {
  display: inline-block; margin-inline-start: 8px; padding: 2px 8px;
  border-radius: 999px; background: #e3000f; color: #fff; font-size: 12px; font-weight: 800;
}
.cmp td.cmp-warranty { color: #b45309; font-weight: 900; }
.cmp-policy { color: #047857; }
@media (max-width: 768px) {
  .cmp thead { display: none; }
  .cmp table, .cmp tbody, .cmp tr, .cmp td { display: block; }
  .cmp-box { background: transparent; border: 0; box-shadow: none; border-radius: 0; }
  .cmp tr { margin-bottom: 16px; overflow: hidden; border: 1px solid #e5e7eb; border-radius: 18px; }
  .cmp tr:not(.cmp-best) { background: #fff; }
  .cmp td { display: flex; justify-content: space-between; gap: 16px; padding: 12px 16px; }
  .cmp td:first-child { border-top: 0; display: block; }
  .cmp td:not(:first-child)::before { content: attr(data-label); flex-shrink: 0; color: #6b7280; font-weight: 600; }
}
`;