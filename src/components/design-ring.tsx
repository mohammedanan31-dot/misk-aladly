"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Words } from "./words";

type Design = { src: string; label: string; alt: string };

const DESIGNS: Design[] = [
  { src: "/designs/ribbon.webp", label: "Misk Aladly", alt: "قارورة مسك العدلي ملفوفة بشريطة حمراء" },
  { src: "/designs/your-choice.webp", label: "Velvet Kiss", alt: "تصميم Velvet Kiss — اختيارك المناسب" },
  { src: "/designs/adrenaline-notes.webp", label: "Adrenaline", alt: "تصميم Adrenaline — مسك خالص ونعومة الباودر" },
  { src: "/designs/icon-last-touch.webp", label: "Icon", alt: "تصميم Icon — آخر لمسة قبل ما تخرج" },
  { src: "/designs/velvet-caramel.webp", label: "Velvet Kiss", alt: "تصميم Velvet Kiss — كراميل ناعم وفانيلا دافية" },
  { src: "/designs/majestic-presence.webp", label: "Majestic", alt: "تصميم Majestic — هيبة تسبق حضورك" },
  { src: "/designs/adrenaline-powder.webp", label: "Adrenaline", alt: "تصميم Adrenaline — لمسة باودر ونفحة مسك" },
  { src: "/designs/four-signatures.webp", label: "The Four", alt: "تصميم أربع تركيبات لكل واحدة شخصية" },
  { src: "/designs/golden-hour.webp", label: "Golden Hour", alt: "قارورة Velvet Kiss عند الغروب" },
  { src: "/designs/gift.webp", label: "The Gift", alt: "علبة هدايا مسك العدلي الخمرية" },
  { src: "/designs/noir-gold.webp", label: "Noir & Gold", alt: "قارورة مسك العدلي الذهبية على الأسود" },
  { src: "/designs/arches.webp", label: "Arches", alt: "قارورة Adrenaline تحت الأقواس عند الغروب" },
];

/**
 * Campaign designs on a 3D ring: drag (or swipe) to spin, it drifts slowly on its own when left alone,
 * tap a card to see it full size. Only the ring element is transformed each frame, the loop sleeps
 * while the ring is off screen, and vertical swipes stay with the page (touch-action: pan-y).
 */
export function DesignRing() {
  const ring = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [radius, setRadius] = useState(420);
  const step = 360 / DESIGNS.length;

  useEffect(() => {
    const st = stage.current, rg = ring.current;
    if (!st || !rg) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ring radius follows the card width so neighbours never collide
    const measure = () => {
      const card = rg.querySelector<HTMLElement>(".ring-card");
      const w = card?.offsetWidth ?? 220;
      setRadius(Math.round(w / 2 / Math.tan(Math.PI / DESIGNS.length) + w * 0.18));
    };
    measure();
    addEventListener("resize", measure);

    let angle = 0, velocity = 0, dragging = false, lastX = 0, moved = 0, visible = false, raf = 0, idleSince = 0;
    const draw = () => {
      rg.style.transform = `translateZ(calc(var(--r) * -1px)) rotateY(${angle.toFixed(2)}deg)`;
    };
    const loop = (t: number) => {
      raf = 0;
      if (!visible) return;
      if (!dragging) {
        if (Math.abs(velocity) > 0.02) {
          angle += velocity;
          velocity *= 0.94; // inertia after a flick
          idleSince = t;
        } else if (!reduce && t - idleSince > 1800) {
          angle -= 0.08; // a slow drift while nobody is touching it
        }
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(st);

    const down = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      lastX = e.clientX;
      velocity = 0;
      st.setPointerCapture(e.pointerId);
      st.classList.add("is-dragging");
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      moved += Math.abs(dx);
      const d = dx * 0.32;
      angle += d;
      velocity = d;
      wake();
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      idleSince = performance.now();
      st.classList.remove("is-dragging");
      st.releasePointerCapture?.(e.pointerId);
      // a tap (not a drag) opens the card under the pointer
      if (moved < 6) {
        const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-i]");
        if (el) setOpen(Number(el.dataset.i));
      }
    };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);

    draw();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", measure);
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
    };
  }, []);

  // keyboard / escape for the viewer
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowLeft") setOpen((n) => ((n ?? 0) + 1) % DESIGNS.length);
      if (e.key === "ArrowRight") setOpen((n) => ((n ?? 0) - 1 + DESIGNS.length) % DESIGNS.length);
    };
    addEventListener("keydown", onKey);
    document.documentElement.classList.add("bag-open");
    return () => {
      removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("bag-open");
    };
  }, [open]);

  return (
    <section id="campaigns" className="relative overflow-hidden py-24 sm:py-32" aria-labelledby="campaigns-title">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-10">
        <p className="kicker reveal">Our <b>Campaigns</b></p>
        <h2 id="campaigns-title" className="mt-6 font-display text-4xl font-bold leading-[1.45] sm:text-6xl">
          <Words text="من" /> <Words text="حملاتنا" wordClass="text-gold" start={1} />
        </h2>
        <p className="reveal mx-auto mt-4 max-w-md font-naskh text-2xl text-rose">صورٌ صُنعت لتُشبه عطورنا.</p>
      </div>

      <div
        ref={stage}
        className="ring-stage relative mx-auto mt-10 h-[24rem] w-full cursor-grab select-none sm:mt-14 sm:h-[30rem] lg:h-[34rem]"
        style={{ perspective: "1400px", touchAction: "pan-y", ["--r" as string]: radius }}
        role="region"
        aria-roledescription="carousel"
        aria-label="تصاميم حملات مسك العدلي — اسحب للتدوير"
      >
        <div ref={ring} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
          {DESIGNS.map((d, i) => (
            <figure
              key={d.src}
              data-i={i}
              className="ring-card absolute left-0 top-0 w-[10rem] sm:w-[14rem] lg:w-[17rem]"
              style={{ transform: `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(${radius}px)` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-[rgba(255,190,140,0.35)] bg-burgundy shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)]">
                <Image src={d.src} alt={d.alt} fill sizes="(min-width:1024px) 272px, (min-width:640px) 224px, 160px" draggable={false} className="pointer-events-none object-cover" />
                <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-[rgba(245,232,214,0.88)] px-3 py-2 text-center font-latin text-xs font-semibold text-[#2a0606] sm:text-sm">
                  {d.label}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center font-latin text-[11px] font-medium uppercase tracking-[0.5em] text-champagne/55">Drag to spin</p>

      {open !== null && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-night/95" role="dialog" aria-modal="true" aria-label={DESIGNS[open].alt} onClick={() => setOpen(null)}>
          <div className="relative h-[84svh] w-[92vw] max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <Image src={DESIGNS[open].src} alt={DESIGNS[open].alt} fill sizes="92vw" className="object-contain" />
          </div>
          <button type="button" onClick={() => setOpen(null)} className="absolute end-5 top-5 flex size-12 items-center justify-center rounded-full border border-champagne/30 text-2xl text-champagne" aria-label="إغلاق">
            ×
          </button>
          <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen((n) => ((n ?? 0) - 1 + DESIGNS.length) % DESIGNS.length)} className="flex size-12 items-center justify-center rounded-full border border-champagne/30 text-champagne" aria-label="التصميم السابق">
              →
            </button>
            <span className="font-latin text-sm tracking-[0.3em] text-champagne/70" dir="ltr">
              {open + 1} / {DESIGNS.length}
            </span>
            <button type="button" onClick={() => setOpen((n) => ((n ?? 0) + 1) % DESIGNS.length)} className="flex size-12 items-center justify-center rounded-full border border-champagne/30 text-champagne" aria-label="التصميم التالي">
              ←
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
