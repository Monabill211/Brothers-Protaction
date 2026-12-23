"use client";

import { motion } from "framer-motion";
import CallIcon from "@mui/icons-material/Call";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
import AddLocationAltIcon from "@mui/icons-material/AddLocationAlt";
import SendIcon from "@mui/icons-material/Send";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useEffect, useRef, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { useSiteText } from "./translations";

export default function Booking() {
  const { dir, t } = useSiteText();
  const [contactOpen, setContactOpen] = useState(false);
  const contactTriggerRef = useRef<HTMLButtonElement>(null);
  const contactCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!contactOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    contactCloseRef.current?.focus();
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeContactPanel();
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [contactOpen]);

  function closeContactPanel() {
    setContactOpen(false);
    window.requestAnimationFrame(() => contactTriggerRef.current?.focus());
  }

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    car: "",
    service: "",
    date: "",
    branch: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const msg =
      `🚗 *حجز جديد — Brothers Protection*%0A%0A` +
      `👤 *الاسم:* ${formData.name}%0A` +
      `📞 *الهاتف:* ${formData.phone}%0A` +
      `🚘 *السيارة:* ${formData.car}%0A` +
      `🛠 *الخدمة:* ${formData.service}%0A` +
      `📅 *التاريخ:* ${formData.date}%0A` +
      `📍 *الفرع:* ${formData.branch}%0A` +
      `📝 *ملاحظات:* ${formData.notes || "لا يوجد"}`;

    window.open(`https://wa.me/201003397852?text=${msg}`, "_blank");

    setFormData({ name: "", phone: "", car: "", service: "", date: "", branch: "", notes: "" });
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      id="Booking"
      dir="rtl"
      style={{
         margin:"auto",
        padding: "100px 16px",
        background: "#fff",
      }}
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-center"
        style={{ marginBottom: "70px" }}
      >
        <p style={{
          color: "#DC2626", letterSpacing: "4px", fontSize: "0.75rem",
          fontWeight: 700, marginBottom: "12px",
        }}>
          BOOK YOUR APPOINTMENT
        </p>

        <h2 style={{
          fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900,
          color: "#111", marginBottom: "20px",
        }}>
          احجز{" "}
          <span style={{
            color:"red",
            WebkitBackgroundClip: "text"
          }}>
            موعدك الآن
          </span>
        </h2>

        <p style={{
          color: "#6b7280", fontSize: "0.95rem", maxWidth: "560px",
          margin: "0 auto", lineHeight: 1.9,
        }}>
          احجز خدمة حماية أو عناية كاملة لسيارتك وسيتم التواصل معك من فريق
          Brothers Protection لتأكيد الحجز.
        </p>
      </motion.div>

      {/* Main */}
      <div
        className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-center"
        style={{ gap: "40px",margin:"auto" }}
      >
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -120, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="w-full max-w-3xl"
          style={{
            background: "#fff",
            border: "1.5px solid #f3f4f6",
            borderRadius: "30px",
            padding: "40px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.08)",
          }}
        >
          <h2 style={{
            textAlign: "center", fontWeight: 900, fontSize: "1.8rem",
            color: "#111", marginBottom: "40px",
          }}>
            احجز خدمتك
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>

            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "20px" }}>
              <Field label="الاسم بالكامل">
                <input type="text" name="name" value={formData.name} onChange={handleChange}
                  placeholder="اكتب اسمك هنا..." style={inputStyle} />
              </Field>
              <Field label="رقم الهاتف">
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
                  placeholder="اكتب رقم هاتفك..." style={inputStyle} />
              </Field>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "20px" }}>
              <Field label="نوع السيارة">
                <input type="text" name="car" value={formData.car} onChange={handleChange}
                  placeholder="BMW M4" style={inputStyle} />
              </Field>
              <Field label="الخدمة المطلوبة">
                <select name="service" value={formData.service} onChange={handleChange} style={inputStyle}>
                  <option value="">اختر الخدمة</option>
                  <option> أفلام حماية / Protecion film </option>
                  <option> عازل الحراري /  thermal insulation </option>
                  <option> تغير لون السيارة /  Wrapping </option>
                  <option> فاميه حاجب الرؤية/  tinted windows </option>
                </select>
              </Field>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "20px" }}>
              <Field label="اليوم المناسب">
                <input type="date" name="date" value={formData.date} onChange={handleChange} style={inputStyle} />
              </Field>
              <Field label="الفرع المناسب">
                <select name="branch" value={formData.branch} onChange={handleChange} style={inputStyle}>
                  <option value="">اختر الفرع</option>
                  <option>الشيخ زايد</option>
                  <option>المهندسين</option>
                  <option>التجمع الخامس</option>
                </select>
              </Field>
            </div>

            {/* Notes */}
            <Field label="ملاحظات إضافية">
              <textarea rows={5} name="notes" value={formData.notes} onChange={handleChange}
                placeholder="اكتب أي تفاصيل إضافية..."
                style={{ ...inputStyle, height: "auto", padding: "20px", resize: "none", borderRadius: "24px" }} />
            </Field>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: "100%", height: "60px", borderRadius: "999px", border: "none",
                background: "linear-gradient(135deg,#DC2626)",
                color: "#fff", fontWeight: 900, fontSize: "1rem", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                boxShadow: "0 4px 20px rgba(220,38,38,0.30)",
                marginTop: "10px",
              }}
            >
                احجز الآن
              <SendIcon />
            </motion.button>
          </form>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 120, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col w-full max-w-md"
          style={{ gap: "20px" }}
        >
          {/* Card */}
          <motion.div
            whileHover={{ y: -8 }}
            style={{
              background: "#fff",
              border: "1.5px solid #f3f4f6",
              borderRadius: "28px",
              padding: "35px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <img src="\img\452863198_122094958910449527_15294905101800547_n.png"
              alt="Brothers Protection logo" className="w-12 mb-4" />
            <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#111", marginBottom: "16px" }}>
              حماية احترافية
            </h2>
            <p style={{ color: "#6b7280", lineHeight: 1.9, fontSize: "0.88rem" }}>
              نستخدم أحدث تقنيات الحماية والعناية للحفاظ على سيارتك بأفضل شكل
              ممكن مع خامات عالمية وضمان حقيقي.
            </p>
          </motion.div>

          <button
            ref={contactTriggerRef}
            type="button"
            className="contact-panel-trigger"
            onClick={() => setContactOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={contactOpen}
          >
            {t.contactButton}
          </button>
        </motion.div>
      </div>
      {contactOpen && (
        <div
          className="contact-panel-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeContactPanel();
          }}
        >
          <section className="contact-panel" role="dialog" aria-modal="true" aria-labelledby="contact-panel-title" dir={dir}>
            <div className="contact-panel-heading">
              <h2 id="contact-panel-title">{t.contactTitle}</h2>
              <button ref={contactCloseRef} type="button" className="contact-panel-close" onClick={closeContactPanel} aria-label={t.close}>
                <CloseIcon />
              </button>
            </div>
            <div className="contact-panel-list">
              <a href="tel:+201003397852"><CallIcon /><span><strong>{t.phone}</strong><bdi>01003397852</bdi></span></a>
              <a href="https://wa.me/201003397852" target="_blank" rel="noopener noreferrer"><WhatsAppIcon /><span><strong>{t.whatsapp}</strong><bdi>01003397852</bdi></span></a>
              <a href="mailto:info@brothersprotection.com"><AttachEmailIcon /><span><strong>{t.email}</strong><bdi>info@brothersprotection.com</bdi></span></a>
              <a href="https://maps.app.goo.gl/YtUA9sgrZxYNLtd98?g_st=ic" target="_blank" rel="noopener noreferrer"><AddLocationAltIcon /><span><strong>{t.zayedBranch}</strong><span>{t.zayedAddress}</span></span></a>
              <a href="https://www.google.com/maps?q=Brothers+Protection%D8%8C+%D9%A6+%D8%AE%D8%A7%D9%86+%D9%8A%D9%88%D9%86%D8%B3+%D9%85%D8%AA%D9%81%D8%B1%D8%B9+%D9%85%D9%86+%D8%B4%D8%A7%D8%B1%D8%B9%D8%8C+%D8%B4%D9%87%D8%A7%D8%A8&ftid=0x14584100284a500f:0x72ec79e9e0de3082&entry=gps&shh=CAE&lucs=,94297699,94231188,94280568,47071704,94218641,94282134,100799877,94286869&g_ep=CAISEjI2LjIxLjEuOTE3Mzg1NDY3MBgAIIgnKkksOTQyOTc2OTksOTQyMzExODgsOTQyODA1NjgsNDcwNzE3MDQsOTQyMTg2NDEsOTQyODIxMzQsMTAwNzk5ODc3LDk0Mjg2ODY5QgJFRw%3D%3D&skid=ffba94ec-0d91-440f-b1b4-e1cffb194a33&g_st=ic" target="_blank" rel="noopener noreferrer"><AddLocationAltIcon /><span><strong>{t.mohandessinBranch}</strong><span>{t.mohandessinAddress}</span></span></a>
              <a href="https://www.google.com/maps/search/Codill%20East%20Mall/@30.030609130859375,31.505521774291992,17z?hl=en" target="_blank" rel="noopener noreferrer"><AddLocationAltIcon /><span><strong>{t.fifthBranch}</strong><span>{t.fifthAddress}</span></span></a>
            </div>
          </section>
        </div>
      )}
      <style jsx>{`
        .contact-panel-trigger { width: 100%; min-height: 48px; border: 0; border-radius: 16px; padding: 12px 20px; background: #dc2626; color: #fff; font: inherit; font-weight: 800; cursor: pointer; }
        .contact-panel-trigger:hover { background: #b91c1c; }
        .contact-panel-trigger:focus-visible, .contact-panel-close:focus-visible, .contact-panel-list a:focus-visible { outline: 3px solid #dc2626; outline-offset: 3px; }
        .contact-panel-backdrop { position: fixed; z-index: 100; inset: 0; display: grid; place-items: center; padding: 24px; background: rgba(17,24,39,.48); }
        .contact-panel { width: min(560px, 100%); max-height: min(82vh, 760px); overflow: auto; border: 1px solid #e5e7eb; border-radius: 24px; padding: 24px; background: #fff; color: #111827; box-shadow: 0 24px 80px rgba(17,24,39,.2); }
        .contact-panel-heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 18px; }
        .contact-panel-heading h2 { margin: 0; font-size: clamp(19px, 4vw, 24px); font-weight: 900; }
        .contact-panel-close { width: 44px; height: 44px; min-width: 44px; min-height: 44px; display: grid; place-items: center; border: 1px solid #e5e7eb; border-radius: 50%; background: #fff; color: #111827; cursor: pointer; }
        .contact-panel-list { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .contact-panel-list a { min-width: 0; min-height: 64px; display: flex; align-items: center; gap: 12px; padding: 12px; border: 1px solid #e5e7eb; border-radius: 14px; color: #111827; text-decoration: none; overflow-wrap: anywhere; }
        .contact-panel-list a > :global(svg) { flex: 0 0 22px; color: #dc2626; }
        .contact-panel-list a > span { min-width: 0; display: grid; gap: 4px; color: #4b5563; font-size: 13px; line-height: 1.6; }
        .contact-panel-list strong { color: #111827; font-size: 13px; }
        @media (max-width: 640px) { .contact-panel-backdrop { align-items: end; padding: 0; } .contact-panel { width: 100%; max-height: 88dvh; border-radius: 24px 24px 0 0; padding: 22px 16px calc(20px + env(safe-area-inset-bottom, 0px)); } .contact-panel-list { grid-template-columns: 1fr; max-height: calc(88dvh - 88px); overflow-y: auto; padding: 2px 3px; } }
      `}</style>
    </motion.section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: "block", color: "#374151", fontWeight: 700, fontSize: "0.88rem", marginBottom: "10px" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", height: "56px", padding: "0 20px",
  borderRadius: "18px", border: "1.5px solid #e5e7eb",
  outline: "none", fontSize: "0.9rem", background: "#fafafa",
  color: "#111", direction: "rtl",
  boxSizing: "border-box",
};
