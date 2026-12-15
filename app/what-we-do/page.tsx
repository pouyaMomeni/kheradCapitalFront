import { MotionRoot } from "../_components/motion-root";
import type { Metadata } from "next";
import Image from "next/image";
import { InvestmentEdge } from "../_components/investment-edge";
import { CenteredStatement, PageHero } from "../_components/page-shared";
import { Footer, SECTION_X, SECTION_Y, TwoToneTitle } from "../_components/sections";

export const metadata: Metadata = {
  title: "What We Do — Kherad Capital",
  description:
    "An integrated investment framework designed to identify opportunities, optimize risk-return profiles, and execute strategies with precision.",
};

const SERVICES = [
  {
    title: "Treasury Management Solution",
    photo: "svc-treasury.jpg",
    body: "Designed for corporations seeking to optimize the return on surplus cash while maintaining appropriate liquidity and controlled risk. Our approach combines active fixed-income management, structured strategies, and disciplined capital allocation.",
  },
  {
    title: "Wealth and Asset Management",
    photo: "svc-wealth.jpg",
    body: "Customized multi-asset portfolios aligned with each investor’s financial objectives, risk tolerance, liquidity needs, and investment horizon, supported by systematic asset allocation and active portfolio management.",
  },
  {
    title: "Global Investment Solutions",
    photo: "svc-global.png",
    body: "Diversified exposure to international financial markets, with a focus on commodities, foreign-currency assets, and global fixed-income instruments, subject to applicable market access requirements.",
  },
  {
    title: "Family Office Services",
    photo: "svc-family.jpg",
    body: "An integrated approach to managing family wealth through strategic asset allocation, consolidated portfolio oversight, financial planning, and long-term wealth preservation.",
  },
];

const SAFEGUARDS = [
  {
    title: "Asset Ownership & Custody",
    glyph: "glyph-custody.svg",
    body: "Clearly defined ownership and dedicated portfolio structures help mitigate custody and counterparty risks",
  },
  {
    title: "Portfolio Risk Management",
    glyph: "glyph-portfolio-risk.svg",
    body: "Hedging, diversification, position sizing, and continuous monitoring support disciplined risk management.",
  },
  {
    title: "Transparency & Reporting",
    glyph: "glyph-reporting.svg",
    body: "Clear reporting provides investors with visibility into portfolio value, performance, liquidity, and risk.",
  },
];

export default function WhatWeDoPage() {
  return (
    <>
      <main>
        <PageHero
          image="/figma/what-hero.jpg"
          eyebrow="What We Do"
          title={[{ text: "Our", className: "text-white/75" }, { text: "Investment Edge" }]}
        >
          An integrated investment framework designed to identify opportunities, optimize
          risk-return profiles, and execute strategies with precision.
        </PageHero>

        <InvestmentEdge />

        {/* Integrated Solutions */}
        <section
          className={`bg-navy-gradient flex flex-col gap-6 lg:gap-16 ${SECTION_X} ${SECTION_Y}`}
          style={{ "--grad-angle": "110deg" } as React.CSSProperties}
        >
          <TwoToneTitle
            first="Integrated Solutions for Private"
            second="and Institutional Capital"
            firstClass="text-slate-400"
            secondClass="text-[#f8fafc]"
            className="lg:leading-[1.2]"
          />
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6" data-stagger="120">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="flex">
                <article className="group flex w-full flex-col overflow-hidden rounded-[4px] border border-white/30 bg-navy-900 transition-[border-color,translate] duration-500 ease-(--e-out) hover:-translate-y-1 hover:border-white/50">
                  <div className="relative h-[184px] w-full overflow-hidden" data-anim="clip-up">
                    <Image
                      src={`/figma/${s.photo}`}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[600ms] ease-(--e-out) group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-col gap-3 p-5" data-anim="fade-up-sm" data-delay="450">
                    <span className="font-numeric text-[13px] leading-5 font-bold text-slate-200">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl leading-[26px] font-medium text-white">{s.title}</h3>
                    <p className="text-[15px] leading-[22px] font-light text-slate-200">{s.body}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <CenteredStatement title="Corporate Finance and Advisory" decorated>
          Strategic financial advisory for corporations, including capital raising, debt financing,
          and investment-related decision-making.
        </CenteredStatement>

        {/* Safeguarding Capital */}
        <section
          className={`bg-navy-gradient flex flex-col gap-6 lg:gap-14 ${SECTION_X} ${SECTION_Y}`}
          style={{ "--grad-angle": "129deg" } as React.CSSProperties}
        >
          <TwoToneTitle
            first="Safeguarding Capital Through"
            second="Structure, Discipline, and Transparency"
            firstClass="text-slate-400"
            secondClass="text-[#f8fafc]"
            className="lg:leading-[1.2]"
          />
          <ul className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4 lg:gap-6" data-stagger="120">
            {SAFEGUARDS.map((s, i) => (
              <li key={s.title} data-anim="fade-up" className="flex">
                <article className="flex w-full flex-col gap-3 rounded-[4px] border border-white/30 bg-navy-900 p-[18px] transition-[border-color,translate] duration-250 hover:-translate-y-[3px] hover:border-white/70 lg:min-h-[167px]">
                  <span className="flex items-center justify-between">
                    <span className="font-numeric text-[13px] leading-5 font-bold text-slate-200">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex size-6 items-center justify-center">
                      <Image src={`/figma/${s.glyph}`} alt="" width={16} height={16} className="size-4" />
                    </span>
                  </span>
                  <h3 className="font-numeric text-lg leading-6 font-bold text-white">{s.title}</h3>
                  <p className="text-sm leading-[21px] font-light text-slate-200">{s.body}</p>
                </article>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer active="/what-we-do" />
      <MotionRoot />
    </>
  );
}
