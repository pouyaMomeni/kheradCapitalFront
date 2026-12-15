import { MotionRoot } from "../_components/motion-root";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "../_components/contact-form";
import { Footer } from "../_components/sections";
import { SiteHeader } from "../_components/site-header";

export const metadata: Metadata = {
  title: "Contact Us — Kherad Capital",
  description: "Private meeting by appointment only. Get in touch with Kherad Capital.",
};

export default function ContactPage() {
  return (
    <>
      <main>
        <section
          data-hero
          className="bg-navy-gradient relative flex h-96 flex-col justify-between overflow-hidden px-6 pt-3 pb-8 text-white md:h-[440px] md:px-10 md:pb-12 lg:h-[511px] lg:px-16 lg:pt-6 lg:pb-16"
          style={{ "--grad-angle": "129deg" } as React.CSSProperties}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-[calc(100%-220px)] h-full w-[480px] md:left-[calc(100%-320px)] lg:left-[calc(100%-446px)] lg:w-[575px]"
            data-anim="slide-in-right"
          >
            <Image src="/figma/kc-arc-contact.svg" alt="" fill className="object-cover object-left" />
          </div>
          <div className="relative mx-auto w-full max-w-[1312px]">
            <SiteHeader />
          </div>
          <div className="relative mx-auto w-full max-w-[1312px]">
            <p className="text-xs leading-[1.5] font-light" data-anim="fade-up-sm" data-delay="300">
              Contact Us
            </p>
            <h1 className="text-[26px] leading-[1.3] font-extralight md:text-[44px] lg:text-6xl" data-stagger="140">
              <span data-anim="mask-up" data-delay="450">
                <span>Private Meeting</span>
              </span>
              <span data-anim="mask-up" data-delay="450">
                <span className="text-white/50">by Appointment Only.</span>
              </span>
            </h1>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1440px] px-6 pt-8 pb-12 md:px-10 md:pb-16 lg:px-16 lg:pb-16" data-hero>
          <ContactForm />
        </section>
      </main>
      <Footer active="/contact" />
      <MotionRoot />
    </>
  );
}
