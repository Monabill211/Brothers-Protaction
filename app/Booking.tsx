"use client";

import { motion } from "framer-motion";
import CallIcon from "@mui/icons-material/Call";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
import AddLocationAltIcon from "@mui/icons-material/AddLocationAlt";
import SendIcon from "@mui/icons-material/Send";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useState } from "react";
import { useSiteText } from "./translations";

export default function Booking() {
  const { t } = useSiteText();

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

  const contactItems = [
    {
      label: t.phone || "رقم الهاتف",
      value: "01003397852",
      href: "tel:+201003397852",
      icon: <CallIcon />,
      ltr: true,
    },
    {
      label: t.whatsapp || "واتساب",
      value: "01003397852",
      href: "https://wa.me/201003397852",
      icon: <WhatsAppIcon />,
      external: true,
      ltr: true,
    },
    {
      label: t.email || "البريد الإلكتروني",
      value: "info@brothersprotection.com",
      href: "mailto:info@brothersprotection.com",
      icon: <AttachEmailIcon />,
      ltr: true,
    },
    {
      label: t.zayedBranch || "فرع الشيخ زايد",
      value: t.zayedAddress || "الشيخ زايد - محور جمال عبد الناصر - ممشي Square One",
      href: "https://maps.app.goo.gl/YtUA9sgrZxYNLtd98?g_st=ic",
      icon: <AddLocationAltIcon />,
      external: true,
    },
    {
      label: t.mohandessinBranch || "فرع المهندسين",
      value: t.mohandessinAddress || "6 خان يونس متفرع من شارع شهاب، الجيزة",
      href: "https://www.google.com/maps?q=Brothers+Protection%D8%8C+%D9%A6+%D8%AE%D8%A7%D9%86+%D9%8A%D9%88%D9%86%D8%B3+%D9%85%D8%AA%D9%81%D8%B1%D8%B9+%D9%85%D9%86+%D8%B4%D8%A7%D8%B1%D8%B9%D8%8C+%D8%B4%D9%87%D8%A7%D8%A8&ftid=0x14584100284a500f:0x72ec79e9e0de3082&entry=gps&shh=CAE&lucs=,94297699,94231188,94280568,47071704,94218641,94282134,100799877,94286869&g_ep=CAISEjI2LjIxLjEuOTE3Mzg1NDY3MBgAIIgnKkksOTQyOTc2OTksOTQyMzExODgsOTQyODA1NjgsNDcwNzE3MDQsOTQyMTg2NDEsOTQyODIxMzQsMTAwNzk5ODc3LDk0Mjg2ODY5QgJFRw%3D%3D&skid=ffba94ec-0d91-440f-b1b4-e1cffb194a33&g_st=ic",
      icon: <AddLocationAltIcon />,
      external: true,
    },
    {
      label: t.fifthBranch || "فرع التجمع الخامس",
      value: t.fifthAddress || "التجمع الخامس - التسعين الشمالي - مول اللوتس 3",
      href: "https://www.google.com/maps/search/Codill%20East%20Mall/@30.030609130859375,31.505521774291992,17z?hl=en",
      icon: <AddLocationAltIcon />,
      external: true,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      id="Booking"
      dir="rtl"
      style={{
        margin: "auto",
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
        <p
          style={{
            color: "#DC2626",
            letterSpacing: "4px",
            fontSize: "0.75rem",
            fontWeight: 700,
            marginBottom: "12px",
          }}
        >
          BOOK YOUR APPOINTMENT
        </p>

        <h2
          style={{
            fontSize: "clamp(2rem,5vw,3rem)",
            fontWeight: 900,
            color: "#111",
            marginBottom: "20px",
          }}
        >
          احجز{" "}
          <span
            style={{
              color: "red",
              WebkitBackgroundClip: "text",
            }}
          >
            موعدك الآن
          </span>
        </h2>

        <p
          style={{
            color: "#6b7280",
            fontSize: "0.95rem",
            maxWidth: "560px",
            margin: "0 auto",
            lineHeight: 1.9,
          }}
        >
          احجز خدمة حماية أو عناية كاملة لسيارتك وسيتم التواصل معك من فريق
          Brothers Protection لتأكيد الحجز.
        </p>
      </motion.div>

      {/* Main */}
      <div
        className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-center"
        style={{ gap: "40px", margin: "auto" }}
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
          <h2
            style={{
              textAlign: "center",
              fontWeight: 900,
              fontSize: "1.8rem",
              color: "#111",
              marginBottom: "40px",
            }}
          >
            احجز خدمتك
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            {/* Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "20px" }}>
              <Field label="الاسم بالكامل">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="اكتب اسمك هنا..."
                  style={inputStyle}
                />
              </Field>
              <Field label="رقم الهاتف">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="اكتب رقم هاتفك..."
                  style={inputStyle}
                />
              </Field>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "20px" }}>
              <Field label="نوع السيارة">
                <input
                  type="text"
                  name="car"
                  value={formData.car}
                  onChange={handleChange}
                  placeholder="BMW M4"
                  style={inputStyle}
                />
              </Field>
              <Field label="الخدمة المطلوبة">
                <select name="service" value={formData.service} onChange={handleChange} style={inputStyle}>
                  <option value="">اختر الخدمة</option>
                  <option> أفلام حماية / Protecion film </option>
                  <option> عازل الحراري / thermal insulation </option>
                  <option> تغير لون السيارة / Wrapping </option>
                  <option> فاميه حاجب الرؤية/ tinted windows </option>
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
              <textarea
                rows={5}
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="اكتب أي تفاصيل إضافية..."
                style={{ ...inputStyle, height: "auto", padding: "20px", resize: "none", borderRadius: "24px" }}
              />
            </Field>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                width: "100%",
                height: "60px",
                borderRadius: "999px",
                border: "none",
                background: "linear-gradient(135deg, #DC2626, #B91C1C)",
                color: "#fff",
                fontWeight: 900,
                fontSize: "1rem",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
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
          style={{ gap: "18px" }}
        >
          {/* Card */}
          <motion.div
            whileHover={{ y: -6 }}
            style={{
              background: "#fff",
              border: "1.5px solid #f3f4f6",
              borderRadius: "28px",
              padding: "35px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            }}
          >
            <img
              src="/img/452863198_122094958910449527_15294905101800547_n.png"
              alt="Brothers Protection logo"
              className="w-12 mb-4"
            />
            <h2 style={{ fontSize: "1.6rem", fontWeight: 900, color: "#111", marginBottom: "16px" }}>
              حماية احترافية
            </h2>
            <p style={{ color: "#6b7280", lineHeight: 1.9, fontSize: "0.88rem" }}>
              نستخدم أحدث تقنيات الحماية والعناية للحفاظ على سيارتك بأفضل شكل
              ممكن مع خامات عالمية وضمان حقيقي.
            </p>
          </motion.div>

          {/* Contact & Branches Cards */}
          {contactItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              whileHover={{ y: -4 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                width: "100%",
                padding: "18px 22px",
                background: "#fff",
                border: "1.5px solid #f3f4f6",
                borderRadius: "22px",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
                textDecoration: "none",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  textAlign: "right",
                  minWidth: 0,
                  flex: 1,
                }}
              >
                <span style={{ color: "#9ca3af", fontSize: "0.82rem", fontWeight: 700 }}>
                  {item.label}
                </span>
                <strong
                  style={{
                    color: "#111827",
                    fontSize: "0.92rem",
                    fontWeight: 900,
                    lineHeight: 1.5,
                    overflowWrap: "anywhere",
                  }}
                >
                  {item.ltr ? <bdi dir="ltr">{item.value}</bdi> : item.value}
                </strong>
              </div>

              <div
                style={{
                  width: "48px",
                  height: "48px",
                  flex: "0 0 48px",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "14px",
                  background: "#fef2f2",
                  color: "#dc2626",
                }}
              >
                {item.icon}
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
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
  width: "100%",
  height: "56px",
  padding: "0 20px",
  borderRadius: "18px",
  border: "1.5px solid #e5e7eb",
  outline: "none",
  fontSize: "0.9rem",
  background: "#fafafa",
  color: "#111",
  direction: "rtl",
  boxSizing: "border-box",
};