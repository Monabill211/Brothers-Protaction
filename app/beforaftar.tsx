"use client";

import { useState } from "react";

const TEXT = {
  ar: {
    eyebrow: "إثبات الجودة على الطبيعة",
    title: "فرق تشوفه بعينك.. وتجربه بإيدك",
    tabs: [
      ["معالجة ذاتية", "المعالجة الذاتية بالحرارة (Self-Healing)", "بنختبر الفيلم قدامك جوه المركز بفرشة سلك أو مفتاح من غير أي مونتاج: مع توجيه الحرارة أو شمس اليوم العادي، الخدوش السطحية بتختفي تماماً وترجع اللمعة في ثواني."],
      ["لمعة نانو 90%", "لمعة أعمق بطبقة نانو سيراميك 90%", "عكس الأفلام العادية اللي بتطفي مع الوقت، خط Brothers Platinum نازل بطبقة نانو سيراميك مدمجة بتدي البوهية لمعة عميقة جداً وطرد فوري للمياه والتراب."],
      ["TPU ضد TPH", "ليه بنحذرك من أفلام TPH الرخيصة؟", "خامات الـ TPH الرخيصة بتصفر تحت شمس مصر وبتنشف وتبوظ طبقة الورنيش وقت الفك. إحنا شغالين بخامات 100% Aliphatic TPU آمنة تماماً على بوهية الفابريكة لحد 12 سنة."],
    ],
    before: "قبل الحماية (دوائر وخدوش)",
    after: "بعد Brothers Platinum",
    hint: "اسحب الخط يمين وشمال عشان تقارن البوهية قبل وبعد فيلم الحماية",
  },
  en: {
    eyebrow: "Quality you can see",
    title: "See the difference.. and test it yourself",
    tabs: [
      ["Self-healing", "Heat-activated self-healing", "We test the film in front of you with a wire brush or a key, no editing: with heat or ordinary sunlight, surface scratches disappear and the gloss returns in seconds."],
      ["90% nano gloss", "Deeper gloss with a 90% nano ceramic layer", "Unlike ordinary films that fade over time, Brothers Platinum has a built-in nano ceramic layer for a very deep gloss and instant water and dust repellency."],
      ["TPU vs TPH", "Why we warn you about cheap TPH films", "Cheap TPH films yellow under the Egyptian sun, dry out and damage the clear coat on removal. We use 100% Aliphatic TPU, safe on factory paint for up to 12 years."],
    ],
    before: "Before (swirls & scratches)",
    after: "After Brothers Platinum",
    hint: "Drag the line to compare the paint before and after protection film",
  },
};

export default function BeforeAfterSlider({ before = "/img/Befor.jpeg", after = "/img/Aftar.jpeg", lang = "ar" }) {
  const [pos, setPos] = useState(50);
const t = TEXT[(lang as keyof typeof TEXT)] || TEXT.ar;
  const [tab, setTab] = useState(0);
  const [, heading, body] = t.tabs[tab];

  return (
    <section className="bas" dir={lang === "ar" ? "rtl" : "ltr"}>
      <style>{css}</style>

      <div className="bas-grid">
        <div>
          <span className="bas-eyebrow">{t.eyebrow}</span>
          <h2 className="bas-title">{t.title}</h2>
          <div className="bas-tabs">
            {t.tabs.map(([label], i) => (
              <button key={label} type="button" aria-pressed={tab === i}
                className={tab === i ? "bas-tab is-active" : "bas-tab"} onClick={() => setTab(i)}>
                {label}
              </button>
            ))}
          </div>
          <div className="bas-card">
            <h3>{heading}</h3>
            <p>{body}</p>
          </div>
        </div>

        <div className="ba" dir="ltr">

      <div className="ba-frame">
        {/* بعد */}
        <img className="ba-img ba-after" src={after} alt={t.after} draggable="false" />

        {/* قبل */}
        <div className="ba-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img className="ba-img ba-before" src={before} alt={t.before} draggable="false" />
        </div>

        <span className="ba-label ba-label-before" dir="auto">{t.before}</span>
        <span className="ba-label ba-label-after" dir="auto">{t.after}</span>

        <div className="ba-line" style={{ left: `${pos}%` }}>
          <span className="ba-handle">↔</span>
        </div>

        <input
          className="ba-range"
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={t.hint}
        />
      </div>

      <p className="ba-hint" dir="auto">{t.hint}</p>
        </div>
      </div>
    </section>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&display=swap');
.bas { background: #fff; color: #111827; font-family: 'Cairo', sans-serif; font-weight: 600; padding: 64px 16px; }
.bas-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 2fr 3fr; gap: 48px; align-items: center; text-align: start; }
.bas-eyebrow { color: #e3000f; font-size: 14px; font-weight: 800; }
.bas-title { margin: 8px 0 20px; font-size: clamp(26px, 3.4vw, 40px); font-weight: 900; line-height: 1.35; }
.bas-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
.bas-tab { padding: 8px 16px; border: 1px solid #e5e7eb; border-radius: 12px; background: #fff; color: #111827; font: 800 13px 'Cairo', sans-serif; cursor: pointer; }
.bas-tab.is-active { background: #e3000f; border-color: #e3000f; color: #fff; }
.bas-card { padding: 24px; min-height: 200px; border: 1px solid #e5e7eb; border-radius: 22px; background: #f9fafb; }
.bas-card h3 { margin: 0 0 12px; font-size: 18px; font-weight: 900; }
.bas-card p { margin: 0; color: #4b5563; font-size: 14px; line-height: 2; }
@media (max-width: 900px) { .bas { padding: 40px 16px; } .bas-grid { grid-template-columns: 1fr; gap: 28px; } }
.ba { --ba-red: #e3000f; width: 100%; }
.ba-frame {
  position: relative; isolation: isolate; overflow: hidden;
  aspect-ratio: 4 / 3; background: #fff;
  border: 1px solid #e5e7eb; border-radius: 24px;
  box-shadow: 0 12px 32px rgba(0,0,0,.08);
}
.ba-img, .ba-layer { position: absolute; inset: 0; width: 100%; height: 100%; }
.ba-img { object-fit: cover; user-select: none; }
.ba-layer { background: #fff; isolation: isolate; }
.ba-label {
  position: absolute; z-index: 2; padding: 6px 12px;
  border-radius: 10px; font-size: 12px; font-weight: 700;
}
.ba-label-before { top: 12px; left: 12px; background: #fff; color: #111; border: 1px solid #e5e7eb; }
.ba-label-after { bottom: 12px; right: 12px; background: var(--ba-red); color: #fff; }
.ba-line {
  position: absolute; z-index: 3; top: 0; bottom: 0; width: 2px;
  transform: translateX(-50%); background: var(--ba-red);
}
.ba-handle {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  display: grid; place-items: center; width: 42px; height: 42px;
  border-radius: 50%; border: 2px solid #fff;
  background: var(--ba-red); color: #fff; font-size: 20px;
  box-shadow: 0 4px 14px rgba(227,0,15,.4);
}
.ba-range {
  position: absolute; inset: 0; z-index: 4; width: 100%; height: 100%;
  margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y;
}
.ba-range::-webkit-slider-thumb { -webkit-appearance: none; width: 44px; height: 400px; }
.ba-frame:focus-within { outline: 2px solid var(--ba-red); outline-offset: 3px; }
.ba-hint { margin-top: 12px; text-align: center; font-size: 13px; color: #6b7280; }
`;