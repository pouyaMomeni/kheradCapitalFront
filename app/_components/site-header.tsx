"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Transparent header over the hero: logo + round menu button + sidebar drawer. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      <header
        className="relative z-10 flex w-full items-center justify-between py-3 lg:py-6"
        data-anim="fade"
        data-delay="200"
      >
        <Link href="/" aria-label="Kherad Capital — Home" className="block">
          <Image
            src="/figma/logo-light.svg"
            alt="Kherad Capital"
            width={135}
            height={54}
            priority
            className="h-[31px] w-[77px] md:h-[38px] md:w-[93px] lg:h-[54px] lg:w-[135px]"
          />
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="site-drawer"
          onClick={() => setOpen(true)}
          className="flex size-8 items-center justify-center rounded-full border border-white transition-colors duration-200 hover:bg-white/10 md:size-9 lg:size-14"
        >
          <Image
            src="/figma/menu.svg"
            alt=""
            width={24}
            height={24}
            className="size-[14px] md:size-4 lg:size-6"
          />
        </button>
      </header>

      <div
        id="site-drawer"
        className="drawer fixed inset-0 z-50"
        data-open={open}
        inert={!open}
        style={{ visibility: open ? "visible" : "hidden", transition: open ? "none" : "visibility 0s linear 0.4s" }}
      >
        <div
          className="drawer-overlay absolute inset-0 bg-navy-900/20"
          onClick={close}
          aria-hidden
        />
        <nav
          aria-label="Main"
          className="drawer-panel absolute inset-y-0 right-0 flex w-full flex-col gap-8 overflow-y-auto bg-navy-900 p-6 md:w-[400px] md:p-10 lg:w-1/2 lg:max-w-[720px] lg:items-end lg:gap-[116px] lg:px-16 lg:py-12"
        >
          <div className="flex w-full justify-end">
            <button
              ref={closeRef}
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="flex size-8 items-center justify-center rounded-full border border-white/30 transition-colors duration-200 hover:bg-white/10 lg:size-14 lg:border-0"
            >
              <Image src="/figma/close-lg.svg" alt="" width={56} height={56} className="size-8 lg:size-14" />
            </button>
          </div>
          <ul className="flex w-full flex-col lg:gap-6">
            {NAV_LINKS.map((l, i) => {
              const active = pathname === l.href;
              return (
                <li
                  key={l.href}
                  className="border-b border-white/30 lg:border-white/15 lg:pb-6"
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`drawer-link flex h-[60px] items-center justify-end overflow-hidden text-right text-[21px] leading-[29px] font-light text-white lg:h-auto lg:text-[36px] lg:leading-normal ${active ? "" : "lg:opacity-75"} transition-opacity hover:opacity-100`}
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <span className="transition-transform">{l.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
