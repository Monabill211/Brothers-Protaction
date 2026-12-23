import { useEffect, useState } from "react";

type Locale = "ar" | "en";

export const siteText = {
  ar: {
    contactButton: "\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",
    contactTitle: "\u0627\u0644\u0641\u0631\u0648\u0639 \u0648\u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0627\u0644\u062a\u0648\u0627\u0635\u0644",
    close: "\u0625\u063a\u0644\u0627\u0642",
    phone: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062a\u0641",
    whatsapp: "\u0648\u0627\u062a\u0633\u0627\u0628",
    email: "\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",
    zayedBranch: "\u0641\u0631\u0639 \u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f",
    zayedAddress: "\u0627\u0644\u0634\u064a\u062e \u0632\u0627\u064a\u062f - \u0645\u062d\u0648\u0631 \u062c\u0645\u0627\u0644 \u0639\u0628\u062f \u0627\u0644\u0646\u0627\u0635\u0631 - \u0645\u0645\u0634\u064a Square One",
    mohandessinBranch: "\u0641\u0631\u0639 \u0627\u0644\u0645\u0647\u0646\u062f\u0633\u064a\u0646",
    mohandessinAddress: "\u0666 \u062e\u0627\u0646 \u064a\u0648\u0646\u0633 \u0645\u062a\u0641\u0631\u0639 \u0645\u0646 \u0634\u0627\u0631\u0639 \u0634\u0647\u0627\u0628\u060c \u0627\u0644\u062c\u064a\u0632\u0629",
    fifthBranch: "\u0641\u0631\u0639 \u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633",
    fifthAddress: "\u0627\u0644\u062a\u062c\u0645\u0639 \u0627\u0644\u062e\u0627\u0645\u0633 - \u0627\u0644\u062a\u0633\u0639\u064a\u0646 \u0627\u0644\u0634\u0645\u0627\u0644\u064a - \u0645\u0648\u0644 \u0627\u0644\u0644\u0648\u062a\u0633 3",
    openVideo: "\u0645\u0634\u0627\u0647\u062f\u0629 \u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0639\u0645\u064a\u0644",
    previousVideo: "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u0633\u0627\u0628\u0642",
    nextVideo: "\u0627\u0644\u0641\u064a\u062f\u064a\u0648 \u0627\u0644\u062a\u0627\u0644\u064a",
    goToVideo: "\u0627\u0646\u062a\u0642\u0644 \u0625\u0644\u0649 \u0627\u0644\u0641\u064a\u062f\u064a\u0648",
    customerEyebrow: "CLIENT MOMENTS",
    customerTitle: "\u0631\u0623\u064a \u0639\u0645\u0644\u0627\u0626\u0646\u0627 \u0627\u0644\u0645\u0645\u064a\u0632\u064a\u0646",
    customerDescription: "\u0644\u062d\u0638\u0627\u062a \u062d\u0642\u064a\u0642\u064a\u0629 \u0645\u0646 \u062f\u0627\u062e\u0644 Brothers Protection",
    captionPrefix: "\u0631\u0623\u064a ",
    instagramMore: "\u0634\u0648\u0641 \u0627\u0644\u0645\u0632\u064a\u062f \u0639\u0644\u0649 \u0627\u0644\u0625\u0646\u0633\u062a\u062c\u0631\u0627\u0645",
  },
  en: {
    contactButton: "Contact us",
    contactTitle: "Branches and contact details",
    close: "Close",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
    zayedBranch: "Sheikh Zayed branch",
    zayedAddress: "Sheikh Zayed - Gamal Abdel Nasser Axis - Square One Walk",
    mohandessinBranch: "Mohandessin branch",
    mohandessinAddress: "6 Khan Younes, off Shehab Street, Giza",
    fifthBranch: "Fifth Settlement branch",
    fifthAddress: "Fifth Settlement - North 90th Street - Lotus Mall 3",
    openVideo: "Watch customer reel",
    previousVideo: "Previous video",
    nextVideo: "Next video",
    goToVideo: "Go to video",
    customerEyebrow: "CLIENT MOMENTS",
    customerTitle: "Hear from our valued customers",
    customerDescription: "Real moments from inside Brothers Protection",
    captionPrefix: "Review from ",
    instagramMore: "See more on Instagram",
  },
} as const;

export function useSiteText() {
  const [locale, setLocale] = useState<Locale>("ar");

  useEffect(() => {
    const update = () => setLocale(document.documentElement.lang.toLowerCase().startsWith("en") ? "en" : "ar");
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    return () => observer.disconnect();
  }, []);

  return { locale, dir: locale === "ar" ? "rtl" : "ltr", t: siteText[locale] };
}
