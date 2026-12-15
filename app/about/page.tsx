import { MotionRoot } from "../_components/motion-root";
import type { Metadata } from "next";
import Image from "next/image";
import { CenteredStatement, PageHero } from "../_components/page-shared";
import { Footer, SECTION_X, SECTION_Y, TwoToneTitle } from "../_components/sections";

export const metadata: Metadata = {
  title: "About Us — Kherad Capital",
  description:
    "Kherad Capital is a quantitative investment management firm combining financial expertise, proprietary technology, and systematic execution.",
};

const AUDIENCES = [
  { title: "Corporations", icon: "icon-building-2.svg", photo: "serve-corporations.jpg" },
  { title: "Financial Institutions", icon: "icon-university.svg", photo: "serve-institutions.jpg" },
  { title: "Family Offices", icon: "icon-users-round.svg", photo: "serve-family-offices.png" },
  { title: "High-Net-Worth Individuals", icon: "icon-user-round-check.svg", photo: "serve-hnwi.jpg" },
];

const DISCIPLINES = [
  { title: "Finance & Investment", icon: "icon-graduation-cap.svg" },
  { title: "Economics & Macro Research", icon: "icon-landmark.svg" },
  { title: "Software Engineering", icon: "icon-sigma.svg" },
  { title: "Quantitative Finance", icon: "icon-scale.svg" },
  { title: "Data Science & Analytics", icon: "icon-cpu.svg" },
  { title: "Risk Management", icon: "icon-code-xml.svg" },
];

const PROCESS = [
  "Market Intelligence",
  "Quantitative Research",
  "Portfolio Construction",
  "Investment Decisions",
  "Systematic Execution",
  "Continuous Monitoring",
];

export default function AboutPage() {
  return (
    <>
      <main>
        <PageHero
          image="/figma/about-hero.jpg"
          eyebrow="About Us"
          title={[{ text: "Where Finance" }, { text: "Meets Technology" }, { text: "and Discipline" }]}
        >
          Kherad Capital is a quantitative investment management firm combining financial
          expertise, proprietary technology, and systematic execution to deliver disciplined
          investment strategies
        </PageHero>

        <CenteredStatement title="Our Investment Philosophy">
          We believe investment decisions should be grounded in evidence, measurable risk, and
          systematic execution rather than market sentiment.
        </CenteredStatement>

        {/* Who we Serve */}
        <section
          className={`bg-navy-gradient relative flex flex-col gap-6 overflow-hidden text-white lg:gap-12 ${SECTION_X} ${SECTION_Y}`}
          style={{ "--grad-angle": "116deg" } as React.CSSProperties}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-[calc(100%-219px)] hidden h-[428px] w-[482px] lg:block"
            data-anim="slide-in-right"
          >
            <Image src="/figma/kc-arcs-about.svg" alt="" fill />
          </div>
          <div className="relative flex flex-col gap-4">
            <TwoToneTitle first="Who we" second="Serve" firstClass="text-white/80" secondClass="text-white" />
            <p
              className="max-w-[1200px] text-[15px] leading-[22px] font-light md:text-xl md:leading-[1.45] lg:text-2xl"
              data-anim="fade-up"
              data-delay="200"
            >
              We develop tailored investment strategies for private and institutional clients,
              aligned with their financial objectives, risk profiles, and investment horizons.
            </p>
          </div>
          <ul className="relative grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-6" data-stagger="130">
            {AUDIENCES.map((a) => (
              <li
                key={a.title}
                data-anim="clip-up"
                className="group relative flex h-[236px] flex-col justify-between overflow-hidden bg-navy-800 px-3.5 py-4 md:h-[320px] md:p-6 lg:h-[440px] lg:pt-8"
              >
                <Image
                  src={`/figma/${a.photo}`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 310px, 50vw"
                  className="object-cover transition-transform duration-[600ms] ease-(--e-out) group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-navy-900/50 transition-colors duration-500 group-hover:bg-navy-900/35" />
                <Image src={`/figma/${a.icon}`} alt="" width={16} height={16} className="relative size-4" />
                <h3 className="font-numeric relative text-xl leading-[1.3] font-bold transition-transform duration-500 ease-(--e-out) group-hover:-translate-y-1 lg:text-2xl">
                  {a.title}
                </h3>
              </li>
            ))}
          </ul>
        </section>

        {/* Multidisciplinary Expertise */}
        <section className={`flex flex-col gap-5 bg-white lg:gap-10 ${SECTION_X} ${SECTION_Y}`}>
          <TwoToneTitle
            first="Multidisciplinary"
            second="Expertise"
            firstClass="text-navy-900"
            secondClass="text-brand-500"
            className="lg:leading-[1.2]"
          />
          <p
            className="max-w-[1200px] text-[15px] leading-[22px] font-light text-slate-500 md:text-xl md:leading-[1.45] lg:text-2xl"
            data-anim="fade-up"
            data-delay="200"
          >
            Our team brings together expertise in finance, economics, mathematics, and technology,
            combining academic knowledge with practical investment experience.
          </p>
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-6" data-stagger="80">
            {DISCIPLINES.map((d) => (
              <li key={d.title} data-anim="fade-up" className="flex">
                <div className="flex w-full h-[100px] flex-col justify-between border border-slate-400 bg-white px-3.5 py-4 transition-[border-color,background-color,translate] duration-250 hover:-translate-y-[3px] hover:border-brand-500 hover:bg-brand-500/5 md:h-[130px] md:p-6 lg:h-[148px]"
              >
                <Image src={`/figma/${d.icon}`} alt="" width={16} height={16} className="size-4" />
                <h3 className="font-numeric text-xl leading-[1.3] font-bold text-navy-900 lg:text-2xl">{d.title}</h3>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Investment Process */}
        <section
          className={`bg-navy-gradient flex flex-col gap-6 text-white lg:gap-12 ${SECTION_X} ${SECTION_Y}`}
          style={{ "--grad-angle": "116deg" } as React.CSSProperties}
        >
          <div className="flex flex-col gap-2">
            <TwoToneTitle first="Investment" second="Process" firstClass="text-white/80" secondClass="text-white" />
            <p
              className="max-w-[1120px] text-[15px] leading-[22px] font-light text-[#fcfcfc] md:text-xl md:leading-[1.45] lg:text-2xl"
              data-anim="fade-up"
              data-delay="200"
            >
              A structured investment process supported by proprietary technology, quantitative
              models, and continuous risk oversight.
            </p>
          </div>
          <div className="relative">
            {/* Desktop connectors: a line through each row + the bend between rows */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
              <div className="absolute top-[108px] left-0 h-px w-full bg-slate-400" data-anim="line-x" data-delay="500" />
              <div className="absolute top-[348px] left-0 h-px w-full bg-slate-400" data-anim="line-x" data-delay="1200" />
              <div className="absolute top-[108px] left-0 h-[240px] w-full" data-anim="fade" data-delay="900">
                <Image src="/figma/process-row-transition.svg" alt="" fill />
              </div>
              {[
                ["calc(33.333% - 5px)", 105.5],
                ["calc(66.666% - 5px)", 105.5],
                ["calc(33.333% - 5px)", 345.5],
                ["calc(66.666% - 5px)", 345.5],
                ["calc(100% - 2.5px)", 225.5],
              ].map(([left, top], i) => (
                <span
                  key={i}
                  className="absolute size-[5px]"
                  style={{ left, top }}
                  data-anim="pop"
                  data-delay={String(600 + i * 150)}
                >
                  <Image src="/figma/process-dot.svg" alt="" width={5} height={5} />
                </span>
              ))}
            </div>
            <ol className="relative grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-6" data-stagger="150">
              {PROCESS.map((step, i) => (
                <li key={step} data-anim="fade-up" className="flex">
                <div
                  className="flex w-full h-32 flex-col justify-between border border-white px-3.5 py-4 transition-[border-color,translate] duration-250 hover:-translate-y-[3px] hover:border-white/70 md:h-44 md:p-6 lg:h-[216px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(-16deg, rgb(7 27 53 / 0.6) 0%, rgb(7 27 53 / 0) 100%), linear-gradient(119deg, var(--color-navy-900) 10.195%, rgb(20 79 155) 136.41%)",
                  }}
                >
                  <span className="font-numeric text-[38px] leading-[41px] font-light tracking-[-0.03em] md:text-[58px] md:leading-[1.08] lg:text-7xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl leading-[1.3] font-normal lg:text-2xl">{step}</h3>
                </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer active="/about" />
      <MotionRoot />
    </>
  );
}
