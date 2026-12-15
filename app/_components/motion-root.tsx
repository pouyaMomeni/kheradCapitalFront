"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Runs the scroll-triggered entrance animations described in
 * design/Kherad-Interaction-Guide.html:
 *  - [data-anim]      element animates in once 20% of it is visible
 *  - [data-delay]     extra delay in ms
 *  - [data-stagger]   on a parent: each [data-anim] child gets index * step ms
 *  - [data-count]     number counts up (1600ms, easeOutCubic)
 *  - [data-hero]      children play on load without waiting for scroll
 */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 767px)").matches;

    // 1) delays and staggers
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((p) => {
      const step = Number(p.dataset.stagger) * (small ? 0.6 : 1);
      Array.from(p.children)
        .filter((c): c is HTMLElement => c instanceof HTMLElement && c.hasAttribute("data-anim"))
        .forEach((c, i) =>
          c.style.setProperty("--d", `${(Number(c.dataset.delay) || 0) + i * step}ms`),
        );
    });
    document
      .querySelectorAll<HTMLElement>("[data-anim][data-delay]")
      .forEach((el) => {
        if (el.parentElement?.hasAttribute("data-stagger")) return;
        el.style.setProperty("--d", `${el.dataset.delay}ms`);
      });

    // 2) count-up
    const fmt = (n: number) => n.toLocaleString("en-US");
    const counters = document.querySelectorAll<HTMLElement>("[data-count]");
    if (!reduce) counters.forEach((el) => (el.textContent = "0"));
    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.count);
      const delay = Number(el.dataset.countDelay) || 0;
      if (reduce) {
        el.textContent = fmt(to);
        return;
      }
      const dur = 1600;
      setTimeout(() => {
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - t0) / dur, 1);
          el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, delay);
    };

    // 3) scroll trigger, once
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const els = proxies.get(e.target) ?? [e.target as HTMLElement];
          els.forEach((el) => {
            el.classList.add("is-in");
            if (el.dataset.count) countUp(el);
          });
          io.unobserve(e.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    // Fully clipped elements (clip-path) never report as intersecting,
    // so clip reveals are observed through their parent.
    const proxies = new Map<Element, HTMLElement[]>();
    document
      .querySelectorAll<HTMLElement>("[data-anim]:not([data-hero] [data-anim]), [data-count]")
      .forEach((el) => {
        const target = el.dataset.anim?.startsWith("clip") && el.parentElement ? el.parentElement : el;
        if (target !== el) proxies.set(target, [...(proxies.get(target) ?? []), el]);
        io.observe(target);
      });

    // 4) hero plays right away
    const raf = requestAnimationFrame(() =>
      document
        .querySelectorAll("[data-hero] [data-anim]")
        .forEach((el) => el.classList.add("is-in")),
    );

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return null;
}
