"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SECTION_X, SECTION_Y, TwoToneTitle } from "./sections";

/* ------------------------------------------------------------------ */
/* A Multi-Layered Investment Capability — 4 glass cards               */
/* Desktop: hover reveals the description. Tablet/mobile: tap = toggle */
/* (card 02 open by default, as in the mobile frame).                  */
/* ------------------------------------------------------------------ */
const CAPABILITIES: { title: string; desc?: string }[] = [
  { title: "Quantitative Research" },
  {
    title: "Financial Engineering",
    desc: "Market data, statistical analysis, mathematical models, and scenario testing support the investment decision-making process.",
  },
  { title: "Systematic Execution" },
  { title: "Active Risk Management" },
];

export function Capabilities() {
  const [open, setOpen] = useState(1);

  return (
    <section
      className={`bg-navy-gradient flex flex-col gap-4 overflow-hidden md:gap-5 lg:gap-6 ${SECTION_X} ${SECTION_Y}`}
    >
      <TwoToneTitle
        first="A Multi-Layered"
        second="Investment Capability"
        firstClass="text-white/80"
        secondClass="text-white"
      />
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-4 lg:gap-6" data-stagger="120">
        {CAPABILITIES.map((c, i) => {
          const isOpen = open === i && !!c.desc;
          return (
            <div key={c.title} data-anim="fade-up-lg" className="flex">
            <article
              data-open={isOpen}
              onClick={() => c.desc && setOpen(isOpen ? -1 : i)}
              className={`cap-card bg-glass flex w-full flex-col justify-between overflow-hidden border border-white px-3.5 py-4 md:h-[290px] md:px-[18px] md:py-5 lg:h-[410px] lg:p-6 ${isOpen ? "min-h-[218px]" : "min-h-[158px]"} ${c.desc ? "cursor-pointer lg:cursor-default" : ""}`}
            >
              <p className="font-numeric text-[38px] leading-[41px] font-light tracking-[-0.03em] text-white md:text-[58px] md:leading-[1.08] lg:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="text-[17px] leading-[22px] font-normal text-white md:text-[26px] md:leading-[1.3] lg:text-3xl">
                  {c.title}
                </h3>
                {c.desc && (
                  <div className="cap-card__desc">
                    <div>
                      <p className="text-[15px] leading-[22px] font-light text-slate-200 md:text-sm md:leading-[1.5]">
                        {c.desc}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Integrated Solutions — accordion + photo (preset 11)               */
/* ------------------------------------------------------------------ */
const SERVICES = [
  {
    title: "Treasury Management Solution",
    desc: "A structured treasury solution designed to outperform conventional low-risk market instruments while maintaining a disciplined approach to capital preservation.",
  },
  {
    title: "Wealth and Asset Management",
    desc: "Customized multi-asset portfolios aligned with investor objectives.",
  },
  {
    title: "Global Investment Solutions",
    desc: "Diversified exposure to international financial markets.",
  },
  {
    title: "Family Office Services",
    desc: "An integrated approach to managing family wealth.",
  },
];

export function Services() {
  const [active, setActive] = useState(0);

  return (
    <section
      className={`bg-navy-gradient flex flex-col gap-5 text-white md:gap-6 lg:gap-10 ${SECTION_X} ${SECTION_Y}`}
      style={{ "--grad-angle": "118deg" } as React.CSSProperties}
    >
      <TwoToneTitle
        first="Integrated Solutions for"
        second="Private and Institutional Capital"
        firstClass="text-white/80"
        secondClass="text-white"
        className="lg:leading-[1.2]"
      />
      <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-6 lg:justify-between">
        <ul className="flex flex-col gap-4 md:w-[286px] md:shrink-0 lg:w-[400px]" data-stagger="90">
          {SERVICES.map((s, i) => {
            const isOpen = active === i;
            return (
              <li key={s.title} data-anim="fade-up" className="flex flex-col gap-4">
                {i > 0 && <div aria-hidden className="h-px w-full bg-white/30" data-anim="line-x" />}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`svc-${i}`}
                  onClick={() => setActive(i)}
                  className={`acc-item group flex w-full items-center gap-2.5 text-left transition-opacity duration-200 lg:gap-8 ${isOpen ? "" : "opacity-90 hover:opacity-100"}`}
                >
                  <span
                    className={`flex-1 text-[18px] leading-[23px] md:text-[22px] md:leading-[1.3] lg:text-2xl ${isOpen ? "font-normal text-white" : "font-light text-slate-200"}`}
                  >
                    {s.title}
                  </span>
                  <Image
                    src="/figma/arrow-right.svg"
                    alt=""
                    width={20}
                    height={20}
                    className={`acc-arrow size-5 shrink-0 ${isOpen ? "rotate-90 brightness-150" : "group-hover:translate-x-1"}`}
                  />
                </button>
                <div id={`svc-${i}`} role="region" className="acc-panel -mt-4" data-open={isOpen}>
                  <div>
                    <p className="pt-1 text-[15px] leading-[22px] font-light text-slate-200 md:text-sm md:leading-[1.5] lg:pr-[52px]">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div
          className="relative h-[212px] w-full overflow-hidden md:h-[460px] md:flex-1 lg:h-[462px] lg:max-w-[864px]"
          data-anim="clip-x"
          data-delay="200"
        >
          {/* Only one photo exists in the design, so every item shows it. */}
          <Image
            key={active}
            src="/figma/services-globe.jpg"
            alt="Close-up of a globe"
            fill
            sizes="(min-width: 1024px) 864px, (min-width: 768px) 50vw, 100vw"
            className="animate-[svc-swap_0.7s_var(--e-out)_both] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Capital Protection — 3 cards with photo reveal (preset 12)          */
/* Desktop: hover. Touch: active while ≥60% of the card is visible.    */
/* ------------------------------------------------------------------ */
const PROTECTION = [
  {
    title: "Asset Ownership & Default Risk",
    desc: "Client assets remain in the investor's own account or within a dedicated portfolio structure.",
  },
  {
    title: "Risk Management",
    desc: "Portfolio risk is managed through hedging, diversification, position sizing, and continuous monitoring.",
  },
  {
    title: "Transparency & Reporting",
    desc: "Investors maintain a clear view of portfolio value, performance, liquidity, and risk throughout the investment period.",
  },
];

function ProtectionCard({ i, title, desc }: { i: number; title: string; desc: string }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.intersectionRatio >= 0.6), {
      threshold: [0, 0.6, 1],
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      data-anim="fade-up-lg"
      data-active={active}
      className="cp-card relative h-[280px] overflow-hidden border border-slate-400 md:h-[352px] md:flex-1 lg:h-[512px]"
    >
      <div aria-hidden className="cp-bg absolute inset-0 bg-navy-800">
        <Image src="/figma/risk-photo.jpg" alt="" fill sizes="(min-width: 1024px) 416px, (min-width: 768px) 33vw, 100vw" className="object-cover" />
        <div className="absolute inset-0 bg-navy-900/50" />
      </div>
      <div className="relative flex h-full flex-col p-5 pt-6 lg:p-6 lg:pt-8">
        <p className="cp-num font-numeric text-[38px] leading-[41px] font-light tracking-[-0.03em] text-navy-900 md:text-[58px] md:leading-[1.08] lg:text-7xl">
          {String(i + 1).padStart(2, "0")}
        </p>
        <div className="mt-auto flex flex-col gap-4 md:gap-6 lg:mb-14 lg:gap-16">
          <h3 className="cp-title font-numeric text-[17px] leading-[22px] font-bold text-navy-900 md:text-[22px] md:leading-[1.3] lg:text-2xl">
            {title}
          </h3>
          <p className="text-[15px] leading-[22px] font-light text-slate-400 md:text-sm md:leading-[1.5]">{desc}</p>
        </div>
      </div>
    </article>
  );
}

export function CapitalProtection() {
  return (
    <section className={`flex flex-col gap-6 md:gap-8 lg:gap-12 ${SECTION_X} ${SECTION_Y}`}>
      <TwoToneTitle
        first="Capital Protection Through"
        second="Structure, Discipline, and Visibility"
        firstClass="text-navy-900"
        secondClass="text-brand-500 mt-2.5"
      />
      <div className="flex flex-col gap-4 md:flex-row md:gap-3.5 lg:gap-8" data-stagger="120">
        {PROTECTION.map((p, i) => (
          <ProtectionCard key={p.title} i={i} {...p} />
        ))}
      </div>
      <div aria-hidden className="h-px w-full bg-brand-500/15" data-anim="line-x" />
    </section>
  );
}
