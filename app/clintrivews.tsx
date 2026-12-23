"use client";

import { useEffect, useRef, useState } from "react";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useSiteText } from "./translations";

const clients = [
  {
    img: "/img/WhatsApp%20Image%202026-06-02%20at%206.09.57%20PM.jpeg",
    href: "https://www.instagram.com/reel/DbJiL6qMczE/?exln=N3QxN3RzZzlyZWg5",
    name: "أستاذ يوسف",
    opinion: "خدمة احترافية وتركيب على أعلى مستوى",
  },
  {
    img: "/img/WhatsApp%20Image%202026-06-02%20at%206.08.55%20PM.jpeg",
    href: "https://www.instagram.com/reel/DePqXM0MS2G/?mdxt=Nzl1eGgwM3U2NmVk",
    name: "كابتن حسام عبد المجيد ",
    opinion: "أفضل مكان جربته في حماية السيارات",
    center: true,
  },
  {
    img: "/img/WhatsApp%20Image%202026-06-02%20at%206.09.35%20PM.jpeg",
    href: "https://www.instagram.com/reel/DePqdGvM74X/?dlrf=MThzNWg4eDZ6d2VmZw==",
    name: "كابتن يوسف اوباما",
    opinion: "الشغل نضيف وفريق محترف جداً",
  },
];

const IgSVG = () => (
  <svg viewBox="0 0 24 24" style={{ width: 13, height: 13, fill: "currentColor" }}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export default function ClientsSection() {
  const { dir, t } = useSiteText();
  const [activeIndex, setActiveIndex] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToCard = (index: number) => {
    const next = (index + clients.length) % clients.length;
    const track = trackRef.current;
    const card = track?.children[next] as HTMLElement | undefined;
    setActiveIndex(next);
    if (track && card) {
      track.scrollTo({
        left: card.offsetLeft - (track.clientWidth - card.clientWidth) / 2,
        behavior: "smooth",
      });
    }
  };

  const updateActiveCard = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearest = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < nearestDistance) {
        nearest = index;
        nearestDistance = distance;
      }
    });
    setActiveIndex(nearest);
  };

  useEffect(() => {
    const track = trackRef.current;
    const initialCard = track?.children[1] as HTMLElement | undefined;
    if (track && initialCard) {
      track.scrollTo({
        left: initialCard.offsetLeft - (track.clientWidth - initialCard.clientWidth) / 2,
        behavior: "auto",
      });
    }
  }, []);

  return (
    <section dir={dir} className="clients-section" aria-labelledby="clients-section-title">
      <div className="clients-section-inner">
        <header className="clients-heading">
          <p className="clients-eyebrow">{t.customerEyebrow}</p>
          <h2 id="clients-section-title">{t.customerTitle}</h2>
          <p className="clients-description">{t.customerDescription}</p>
        </header>

        <div className="clients-carousel-shell">
          <button
            type="button"
            className="clients-arrow clients-arrow-previous"
            onClick={() => scrollToCard(activeIndex - 1)}
            aria-label={t.previousVideo}
          >
            {dir === "rtl" ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </button>

          <div className="clients-carousel" ref={trackRef} onScroll={updateActiveCard} dir="ltr">
            {clients.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`clients-video-card${activeIndex === index ? " is-active" : ""}`}
                aria-label={`${t.openVideo}: ${item.name}`}
                aria-current={activeIndex === index ? "true" : undefined}
                dir={dir}
              >
                <img src={item.img} alt="" loading="lazy" />
                <span className="clients-video-shade" />
                <span className="clients-reel-badge"><IgSVG /> Reel</span>
                <span className="clients-play-button" aria-hidden="true"><PlayCircleIcon /></span>
                <span className="clients-card-caption">
                  <strong>{t.captionPrefix}{item.name}</strong>
                  {activeIndex === index && item.opinion && <small>{item.opinion}</small>}
                </span>
              </a>
            ))}
          </div>

          <button
            type="button"
            className="clients-arrow clients-arrow-next"
            onClick={() => scrollToCard(activeIndex + 1)}
            aria-label={t.nextVideo}
          >
            {dir === "rtl" ? <ChevronLeftIcon /> : <ChevronRightIcon />}
          </button>
        </div>

        <div className="clients-dots" role="group" aria-label={t.customerTitle}>
          {clients.map((item, index) => (
            <button
              type="button"
              key={item.href}
              className={`clients-dot${activeIndex === index ? " is-active" : ""}`}
              onClick={() => scrollToCard(index)}
              aria-label={`${t.goToVideo} ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>

        <div className="clients-instagram-wrap">
          <a
            href="https://www.instagram.com/brothers.protection"
            target="_blank"
            rel="noopener noreferrer"
            className="clients-instagram-button"
          >
            <IgSVG />
            {t.instagramMore}
          </a>
        </div>
      </div>

      <style jsx>{`
        .clients-section { width: 100%; overflow: hidden; padding: clamp(64px, 8vw, 112px) 0; background: #fff; color: #111827; }
        .clients-section-inner { width: min(1160px, 100%); margin: 0 auto; }
        .clients-heading { padding: 0 20px; margin: 0 auto 36px; text-align: center; }
        .clients-eyebrow { margin: 0 0 12px; color: #dc2626; font-size: 12px; font-weight: 800; letter-spacing: .14em; }
        .clients-heading h2 { max-width: 780px; margin: 0 auto 12px; color: #111827; font-size: clamp(26px, 5vw, 48px); line-height: 1.35; font-weight: 900; text-wrap: balance; }
        .clients-description { max-width: 600px; margin: 0 auto; color: #6b7280; font-size: 14px; line-height: 1.8; }
        .clients-carousel-shell { position: relative; }
        .clients-carousel { display: flex; align-items: center; gap: 16px; overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x mandatory; scroll-behavior: smooth; scrollbar-width: none; padding: 14px 13vw 22px; }
        .clients-carousel::-webkit-scrollbar { display: none; }
        .clients-video-card { position: relative; display: block; flex: 0 0 min(74vw, 300px); width: min(74vw, 300px); aspect-ratio: 9 / 16; overflow: hidden; border: 1px solid #e5e7eb; border-radius: 24px; background: #f9fafb; color: #fff; text-decoration: none; scroll-snap-align: center; transform: scale(.9); opacity: .62; box-shadow: 0 8px 24px rgba(17,24,39,.08); transition: transform 220ms ease, opacity 220ms ease, box-shadow 220ms ease; }
        .clients-video-card.is-active { z-index: 1; transform: scale(1); opacity: 1; border-color: rgba(220,38,38,.4); box-shadow: 0 18px 42px rgba(17,24,39,.16); }
        .clients-video-card img, .clients-video-shade { position: absolute; inset: 0; width: 100%; height: 100%; }
        .clients-video-card img { object-fit: cover; }
        .clients-video-shade { background: linear-gradient(180deg, rgba(0,0,0,.04) 30%, rgba(0,0,0,.78) 100%); }
        .clients-reel-badge { position: absolute; top: 14px; inset-inline-start: 14px; display: inline-flex; align-items: center; gap: 6px; min-height: 30px; padding: 4px 10px; border-radius: 999px; background: #dc2626; color: #fff; font-size: 12px; font-weight: 800; }
        .clients-reel-badge :global(svg) { width: 14px; height: 14px; fill: currentColor; }
        .clients-play-button { position: absolute; top: 50%; left: 50%; display: grid; place-items: center; width: 64px; height: 64px; border: 2px solid rgba(255,255,255,.9); border-radius: 50%; background: rgba(220,38,38,.9); color: #fff; transform: translate(-50%, -50%); box-shadow: 0 5px 18px rgba(0,0,0,.22); }
        .clients-play-button :global(svg) { font-size: 38px; }
        .clients-card-caption { position: absolute; inset-inline: 16px; bottom: 16px; display: grid; gap: 6px; color: #fff; text-align: start; line-height: 1.5; }
        .clients-card-caption strong { font-size: 15px; font-weight: 900; }
        .clients-card-caption small { font-size: 12px; color: rgba(255,255,255,.8); }
        .clients-arrow { position: absolute; top: 50%; z-index: 2; display: none; place-items: center; width: 48px; height: 48px; min-width: 48px; min-height: 48px; border: 1px solid #e5e7eb; border-radius: 50%; background: #fff; color: #111827; transform: translateY(-50%); box-shadow: 0 4px 16px rgba(17,24,39,.12); cursor: pointer; }
        .clients-arrow-previous { inset-inline-start: 16px; }
        .clients-arrow-next { inset-inline-end: 16px; }
        .clients-dots { display: flex; justify-content: center; align-items: center; gap: 4px; margin: 0 auto 22px; }
        .clients-dot { display: grid; place-items: center; width: 44px; height: 44px; min-width: 44px; min-height: 44px; border: 0; padding: 0; background: transparent; cursor: pointer; }
        .clients-dot::after { content: ""; width: 9px; height: 9px; border-radius: 999px; background: #d1d5db; }
        .clients-dot.is-active::after { width: 24px; background: #dc2626; }
        .clients-instagram-wrap { padding: 0 16px; text-align: center; }
        .clients-instagram-button { display: inline-flex; align-items: center; justify-content: center; gap: 9px; max-width: 100%; min-height: 48px; padding: 10px 20px; border: 1px solid #dc2626; border-radius: 14px; color: #b91c1c; text-align: center; text-decoration: none; font-size: 14px; line-height: 1.5; font-weight: 900; }
        .clients-instagram-button:hover { background: #fef2f2; }
        .clients-instagram-button :global(svg) { width: 16px; height: 16px; fill: currentColor; }
        @media (min-width: 768px) { .clients-carousel { gap: 22px; padding: 20px 72px 28px; } .clients-video-card { flex-basis: min(25vw, 280px); width: min(25vw, 280px); } .clients-arrow { display: grid; } }
        @media (prefers-reduced-motion: reduce) { .clients-carousel { scroll-behavior: auto; } .clients-video-card { transition: none; } }
      `}</style>
    </section>
  );
}
