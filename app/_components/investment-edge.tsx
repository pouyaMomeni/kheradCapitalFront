"use client";

import Image from "next/image";
import { useState } from "react";

/* Positions from the 536×608 Figma frame, converted to % so it scales on mobile. */
const W = 536;
const H = 608;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;

type Ring = {
  layer: number; // 0 Research · 1 Engineering · 2 Execution · 3 Risk
  label: string;
  left: number;
  top: number;
  size: number;
  images: { src: string; inset?: string }[];
  labelTop: number;
};

const RINGS: Ring[] = [
  { layer: 0, label: "Research", left: 12, top: 48, size: 512, labelTop: 66, images: [{ src: "ring-research.svg" }] },
  { layer: 1, label: "Engineering", left: 72, top: 108, size: 392, labelTop: 126, images: [{ src: "ring-engineering.svg", inset: "-1.79% -9.95% -34.69% -9.95%" }] },
  {
    layer: 2,
    label: "Execution",
    left: 132,
    top: 168,
    size: 272,
    labelTop: 186,
    images: [{ src: "ring-execution-a.svg" }, { src: "ring-execution-b.svg", inset: "-2.57% -14.34% -50% -14.34%" }],
  },
  { layer: 3, label: "Risk", left: 192, top: 228, size: 152, labelTop: 293, images: [{ src: "ring-risk.svg", inset: "-4.61% -25.66% -89.47% -25.66%" }] },
];

const CARDS = [
  {
    title: "Quantitative Research",
    glyph: "glyph-research.svg",
    body: "We use market data, statistical analysis, and quantitative models to identify investment opportunities and evaluate market scenarios.",
  },
  {
    title: "Financial Engineering",
    glyph: "glyph-engineering.svg",
    body: "We combine financial instruments, derivatives, and hedging strategies to construct portfolios with targeted risk-return profiles.",
  },
  {
    title: "Systematic Execution",
    glyph: "glyph-execution.svg",
    body: "Proprietary systems and predefined execution rules translate investment decisions into consistent market actions.",
  },
  {
    title: "Active Risk Management",
    glyph: "glyph-risk.svg",
    body: "We continuously monitor market exposure, liquidity, concentration, and counterparty risk to manage portfolio vulnerabilities",
  },
];

/** Concentric rings + 4 cards. Hover (or tap) a card to light its ring, and vice versa. */
export function InvestmentEdge() {
  const [active, setActive] = useState<number | null>(null);
  const toggle = (i: number) => setActive((a) => (a === i ? null : i));

  return (
    <section className="bg-white px-6 py-12 md:px-10 md:py-16 lg:px-16 lg:py-20">
      <div className="mx-auto flex max-w-[1312px] flex-col items-center gap-4 lg:flex-row lg:gap-16">
        <div
          className="relative w-[320px] shrink-0 md:w-[440px] lg:w-[536px]"
          style={{ aspectRatio: `${W} / ${H}` }}
          aria-hidden
        >
          {[...RINGS].reverse().map((r, i) => (
            // Order reversed only for the entrance stagger (centre → outside).
            <div
              key={r.label}
              data-anim="scale-in"
              data-delay={String(i * 150)}
              className="absolute"
              style={{
                left: pct(r.left, W),
                top: pct(r.top, H),
                width: pct(r.size, W),
                aspectRatio: "1",
                zIndex: r.layer + 1,
              }}
            >
              <div
                className="pointer-events-none relative size-full rounded-full transition-[opacity,filter,box-shadow] duration-300 ease-(--e-out)"
                style={{
                  opacity: active === null || active === r.layer ? 1 : 0.4,
                  filter: active === r.layer ? "brightness(1.3)" : undefined,
                  boxShadow: active === r.layer ? "inset 0 0 0 2px rgb(255 255 255 / 0.9)" : undefined,
                }}
              >
                {r.images.map((img) => (
                  <div key={img.src} className="absolute" style={{ inset: img.inset ?? "0" }}>
                    <Image src={`/figma/${img.src}`} alt="" fill unoptimized />
                  </div>
                ))}
              </div>
              {/* Circular hit area so hovering a ring doesn't trigger the ones under it */}
              <div
                className="absolute inset-0 cursor-pointer rounded-full"
                onMouseEnter={() => setActive(r.layer)}
                onMouseLeave={() => setActive(null)}
                onClick={() => toggle(r.layer)}
              />
            </div>
          ))}
          {RINGS.map((r, i) => (
            <span
              key={r.label}
              className="pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 text-[10px] leading-[1.5] font-light whitespace-nowrap text-white md:text-xs lg:text-sm"
              style={{ top: pct(r.labelTop, H) }}
            >
              <span className="block" data-anim="fade" data-delay={String(650 + (3 - i) * 150)}>
                {r.label}
              </span>
            </span>
          ))}
        </div>

        <ul className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:gap-6" data-stagger="110">
          {CARDS.map((c, i) => (
            <li key={c.title} data-anim="fade-up" data-delay="700" className="flex">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => toggle(i)}
                aria-pressed={active === i}
                className={`flex w-full flex-col gap-3 rounded-[4px] border bg-[#f8fafc] p-[18px] text-left transition-[border-color,box-shadow] duration-300 ease-(--e-out) lg:min-h-[192px] ${
                  active === i ? "border-brand-500 shadow-[0_8px_24px_rgb(51_101_210_/_0.12)]" : "border-slate-200"
                }`}
              >
                <span className="flex w-full items-center justify-between">
                  <span className="font-numeric text-[13px] leading-5 font-bold text-brand-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex size-6 items-center justify-center">
                    <Image src={`/figma/${c.glyph}`} alt="" width={16} height={16} className="size-4" />
                  </span>
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-lg leading-6 font-medium text-navy-900">{c.title}</span>
                  <span className="text-[15px] leading-[22px] font-light text-[#475569]">{c.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
