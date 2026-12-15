import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";

const LINES = ["Markets Are Uncertain.", "Investment Decisions", "Should Not Be."];
const PRINCIPLES = [
  { icon: "/figma/principle-precision.svg", label: "Precision in Investment." },
  { icon: "/figma/principle-discipline.svg", label: "Discipline in Risk." },
  { icon: "/figma/principle-clarity.svg", label: "Clarity in Execution." },
];

export function Hero() {
  return (
    <section
      data-hero
      className="relative flex h-[700px] flex-col items-center justify-between overflow-hidden px-6 pt-3 pb-8 text-white md:h-[725px] md:px-10 md:pb-11 lg:h-[802px] lg:px-16 lg:pt-6 lg:pb-12"
    >
      <div aria-hidden className="hero-bg pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src="/figma/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="hero-scrim absolute inset-0 bg-hero-scrim" />
      </div>

      <div className="relative w-full max-w-[1312px]">
        <SiteHeader />
      </div>

      <div className="relative flex w-full max-w-[1280px] flex-col items-center gap-7 lg:gap-12">
        <div className="flex w-full flex-col gap-[14px] text-center md:gap-4">
          <p className="text-xs leading-[1.6] font-light" data-anim="fade-up-sm" data-delay="300">
            Quantitative Hedge Fund &amp; Wealth Management
          </p>
          {/* Desktop/tablet: line by line. Mobile: word by word (line breaks differ). */}
          <h1 className="text-[26px] leading-[1.5] font-light md:text-[42px] md:leading-[1.1] lg:text-[64px]">
            <span className="hidden md:block" data-stagger="140">
              {LINES.map((line) => (
                <span key={line} data-anim="mask-up" data-delay="450">
                  <span>{line}</span>
                </span>
              ))}
            </span>
            <span className="block text-pretty md:hidden" data-stagger="60">
              {LINES.join(" ")
                .split(" ")
                .map((w, i) => (
                  <span key={i} data-anim="mask-up" data-delay="450" className="inline-mask">
                    <span>{w}&nbsp;</span>
                  </span>
                ))}
            </span>
          </h1>
        </div>

        <div
          className="flex w-full flex-col gap-3 md:max-w-[640px] md:flex-row md:gap-4 lg:gap-6"
          data-stagger="100"
        >
          <Link
            href="/contact"
            className="btn-primary on-dark flex h-[52px] items-center justify-center bg-white px-5 text-center text-sm leading-[1.5] text-ink md:flex-1 md:px-6 lg:h-14 lg:w-[336px] lg:flex-none"
            data-anim="fade-up"
            data-delay="1100"
          >
            Request a Private Meeting
          </Link>
          <Link
            href="/what-we-do"
            className="btn-outline flex h-[52px] items-center justify-center gap-3 border border-white px-5 text-sm leading-[1.5] font-light text-white md:flex-1 md:px-6 lg:h-14 lg:w-[276px] lg:flex-none"
            data-anim="fade-up"
            data-delay="1100"
          >
            Explore What We Do
            <Image src="/figma/chevron-right-white.svg" alt="" width={16} height={16} className="btn-arrow size-4" />
          </Link>
        </div>
      </div>

      <ul
        className="relative flex w-[206px] flex-col items-start gap-4 md:w-full md:max-w-[1280px] md:flex-row md:items-center md:justify-between lg:pt-[88px]"
        data-stagger="120"
      >
        {PRINCIPLES.map((p) => (
          <li
            key={p.label}
            className="flex items-center gap-[9px] text-sm leading-[1.5] font-light md:gap-[10px]"
            data-anim="fade-up"
            data-delay="1400"
          >
            <Image src={p.icon} alt="" width={20} height={20} className="size-5" />
            {p.label}
          </li>
        ))}
      </ul>
    </section>
  );
}
