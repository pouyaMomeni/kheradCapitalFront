import Image from "next/image";
import Link from "next/link";

/** Shared section padding: 24px mobile · 40px tablet · 64px desktop */
export const SECTION_X = "px-6 md:px-10 lg:px-16";
export const SECTION_Y = "py-12 md:py-16 lg:py-20";

/** Two-tone, two-line section title with mask-up per line (preset 2). */
export function TwoToneTitle({
  first,
  second,
  firstClass,
  secondClass,
  className = "",
  as: Tag = "h2",
}: {
  first: string;
  second: string;
  firstClass: string;
  secondClass: string;
  className?: string;
  as?: "h2" | "h3";
}) {
  return (
    <Tag className={`font-light text-[26px] leading-[31px] md:text-[40px] md:leading-[1.16] lg:text-5xl ${className}`}>
      <span data-anim="mask-up" className={firstClass}>
        <span>{first}</span>
      </span>
      <span data-anim="mask-up" data-delay="100" className={secondClass}>
        <span>{second}</span>
      </span>
    </Tag>
  );
}

export function Statement() {
  return (
    <section
      className={`flex flex-col gap-[18px] bg-white py-12 md:flex-row md:items-center md:gap-6 md:py-16 lg:justify-center lg:gap-10 lg:py-24 ${SECTION_X}`}
    >
      <h2
        className="shrink-0 text-[26px] leading-[31px] font-light text-brand-500 md:w-[194px] md:text-[40px] md:leading-[1.2] lg:w-auto lg:text-5xl lg:whitespace-nowrap"
        data-anim="mask-up"
      >
        <span>Who We Are?</span>
      </h2>
      <div
        aria-hidden
        className="hidden w-px self-stretch bg-slate-200 lg:block"
        data-anim="line-y"
        data-delay="150"
      />
      <div className="flex flex-col gap-4 md:gap-5 lg:max-w-[848px] lg:gap-6">
        <p
          className="text-[15px] leading-[22px] font-light text-slate-500 md:text-[22px] md:leading-[1.35] lg:text-2xl"
          data-anim="fade-up"
          data-delay="200"
        >
          We combine quantitive research, financial engineering, and systematic execution to make
          investment decisions more consistent.
        </p>
        <Link
          href="/about"
          className="group flex w-fit items-center gap-2 text-xs leading-[1.3] font-light text-brand-500"
          data-anim="fade-up"
          data-delay="350"
        >
          <span className="link-underline">Learn More About Us</span>
          <Image src="/figma/chevron-right-brand.svg" alt="" width={16} height={16} className="link-arrow size-4" />
        </Link>
      </div>
    </section>
  );
}

const STATS = [
  { value: 5000, prefix: "+", suffix: "", label: "Billion Toman AUM" },
  { value: 8000, prefix: "+", suffix: "", label: "Billion Toman Trading Volume per month" },
  { value: 50, prefix: "+", suffix: "", label: "Clients" },
  { value: 7, prefix: "+", suffix: " years", label: "of commendable performance" },
];

export function Metrics() {
  return (
    <section className={`flex flex-col gap-5 md:gap-6 lg:gap-10 ${SECTION_X} ${SECTION_Y}`}>
      <TwoToneTitle
        first="Kherad Capital"
        second="at a Glance"
        firstClass="text-navy-900"
        secondClass="text-brand-500"
        className="lg:leading-[1.2]"
      />
      <div className="grid grid-cols-2 gap-x-3 gap-y-4 text-center md:gap-4 lg:flex lg:items-stretch lg:justify-between lg:gap-0">
        {STATS.map((s, i) => (
          <div key={s.label} className="contents">
            {i > 0 && (
              <div
                aria-hidden
                className="hidden w-px shrink-0 bg-slate-400 lg:block"
                data-anim="line-y"
                data-delay={String(i * 150)}
              />
            )}
            <div className="flex flex-col items-center gap-3 lg:flex-1">
              <p className="font-numeric text-[28px] leading-[34px] font-bold text-ink md:text-[40px] md:leading-none lg:text-[54px]">
                {s.prefix}
                <span className="tabular" data-count={s.value} data-count-delay={i * 150}>
                  {s.value.toLocaleString("en-US")}
                </span>
                {s.suffix}
              </p>
              <p
                className="font-numeric text-sm leading-[1.5] text-ink-soft"
                data-anim="fade-up-sm"
                data-delay="1000"
              >
                {s.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section
      className={`bg-navy-gradient relative flex flex-col items-center gap-6 overflow-hidden text-center text-white lg:gap-10 ${SECTION_X} ${SECTION_Y}`}
      style={{ "--grad-angle": "135deg" } as React.CSSProperties}
    >
      {/* Side chevrons (tablet + desktop) */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 -left-[217px] hidden h-full w-[376px] md:block lg:-left-[189px] lg:w-[462px]"
        data-anim="slide-in-left"
      >
        <Image src="/figma/chevrons-left.svg" alt="" fill className="-scale-x-100 object-contain object-left" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 hidden h-full w-[376px] md:block md:left-[calc(100%-159px)] lg:left-[calc(100%-273px)] lg:w-[462px]"
        data-anim="slide-in-right"
      >
        <Image src="/figma/chevrons-right.svg" alt="" fill className="object-contain object-left" />
      </div>
      {/* Mobile arc */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[66px] left-[163px] h-[386px] w-[435px] md:hidden"
        data-anim="slide-in-right"
      >
        <Image src="/figma/kc-arc-mobile.svg" alt="" fill />
      </div>

      <h2 className="relative text-2xl leading-[39px] md:text-[49px] md:leading-[1.3] lg:text-6xl" data-stagger="120">
        <span data-anim="mask-up" className="font-extralight">
          <span>Private Meeting</span>
        </span>
        <span data-anim="mask-up" className="font-normal">
          <span>by Appointment Only.</span>
        </span>
      </h2>
      <Link
        href="/contact"
        className="btn-primary on-dark relative flex h-11 w-[164px] items-center justify-center bg-white px-5 text-sm leading-[1.5] text-navy-900 md:h-[53px] md:px-6"
        data-anim="fade-up"
        data-delay="450"
      >
        Contact Us
      </Link>
    </section>
  );
}

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/contact", label: "Contact" },
];

export function Footer({ active = "/" }: { active?: string }) {
  return (
    <footer className={`flex flex-col gap-[30px] bg-white pt-[38px] pb-8 md:gap-10 md:pt-12 md:pb-10 lg:gap-[72px] lg:p-16 ${SECTION_X}`}>
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between" data-anim="fade-up">
        <Link href="/" aria-label="Kherad Capital — Home">
          <Image
            src="/figma/logo-dark.svg"
            alt="Kherad Capital"
            width={153}
            height={61}
            className="h-[41px] w-[101px] md:h-9 md:w-[90px] lg:h-[61px] lg:w-[153px]"
          />
        </Link>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-3.5 gap-y-3.5 text-sm leading-[1.5] font-light md:w-[352px] md:gap-5 lg:gap-x-8 lg:gap-y-[19px]" data-stagger="60">
            {FOOTER_LINKS.map((l) => (
              <li key={l.href} data-anim="fade-up">
                <Link
                  href={l.href}
                  aria-current={active === l.href ? "page" : undefined}
                  className={`link-underline transition-colors duration-200 hover:text-brand-500 ${active === l.href ? "text-brand-500" : "text-navy-900"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="h-px w-full bg-navy-900/15" />
      <p className="text-center text-xs leading-[1.5] font-light text-slate-400">
        © Kherad Capital. All rights reserved.
      </p>
    </footer>
  );
}
