import Image from "next/image";
import type { ReactNode } from "react";
import { SECTION_X } from "./sections";
import { SiteHeader } from "./site-header";

/** Photo hero used by About Us and What We Do. */
export function PageHero({
  image,
  eyebrow,
  title,
  children,
}: {
  image: string;
  eyebrow: string;
  /** Each item is one line on tablet/desktop (mask-up per line). */
  title: { text: string; className?: string }[];
  children: ReactNode;
}) {
  return (
    <section
      data-hero
      className="relative flex h-[600px] flex-col gap-9 overflow-hidden px-6 pt-3 pb-8 text-white md:h-[680px] md:gap-14 md:px-10 lg:h-[802px] lg:gap-[72px] lg:px-16 lg:pt-6 lg:pb-24"
    >
      <div aria-hidden className="hero-bg pointer-events-none absolute inset-0 overflow-hidden">
        <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
        <div
          className="hero-scrim absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(119deg, rgb(3 25 64) 6.23%, rgb(3 25 64 / 0.3) 93.3%)",
          }}
        />
      </div>
      <div className="relative mx-auto w-full max-w-[1312px]">
        <SiteHeader />
      </div>
      <div className="relative mx-auto flex w-full max-w-[1312px] flex-col gap-4 lg:gap-6">
        <p className="text-xs leading-[1.45] font-light" data-anim="fade-up-sm" data-delay="300">
          {eyebrow}
        </p>
        <h1
          className="max-w-[760px] text-[26px] leading-[39px] font-light md:text-5xl md:leading-[1.16] lg:text-[64px]"
          data-stagger="140"
        >
          {title.map((t) => (
            <span key={t.text} data-anim="mask-up" data-delay="450" className={t.className}>
              <span>{t.text}</span>
            </span>
          ))}
        </h1>
        <p
          className="max-w-[900px] text-[15px] leading-[22px] font-light opacity-90 md:text-base md:leading-[1.45] lg:text-sm"
          data-anim="fade-up"
          data-delay="1000"
        >
          {children}
        </p>
      </div>
    </section>
  );
}

/** Centered white statement (Our Investment Philosophy / Corporate Finance). */
export function CenteredStatement({
  title,
  children,
  decorated = false,
}: {
  title: string;
  children: ReactNode;
  decorated?: boolean;
}) {
  return (
    <section
      className={`relative flex flex-col gap-4 overflow-hidden bg-white py-12 md:items-center md:py-20 md:text-center lg:px-44 lg:py-28 ${SECTION_X}`}
    >
      {decorated && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute top-[-78px] left-[-375px] hidden h-[511px] w-[575px] lg:block"
            data-anim="slide-in-left"
          >
            <Image src="/figma/kc-arc-left.svg" alt="" fill className="-scale-x-100" />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute top-[-78px] left-[calc(100%-200px)] hidden h-[511px] w-[575px] lg:block"
            data-anim="slide-in-right"
          >
            <Image src="/figma/kc-arc-right.svg" alt="" fill />
          </div>
        </>
      )}
      <h2
        className="relative text-[26px] leading-[31px] font-light text-navy-900 md:text-[40px] md:leading-[1.2] lg:text-5xl"
        data-anim="mask-up"
      >
        <span>{title}</span>
      </h2>
      <p
        className="relative max-w-[1088px] text-[15px] leading-[22px] font-light text-slate-500 md:text-xl md:leading-[1.3] lg:text-2xl"
        data-anim="fade-up"
        data-delay="200"
      >
        {children}
      </p>
    </section>
  );
}
