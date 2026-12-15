"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";

const SERVICES = [
  "Treasury Management Solution",
  "Wealth and Asset Management",
  "Global Investment Solutions",
  "Family Office Services",
  "Corporate Finance and Advisory",
];

type Errors = Partial<Record<"name" | "email" | "consent", string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MESSAGE = 1000;

const inputBase =
  "h-14 w-full border bg-white px-4 text-sm leading-[1.5] font-light text-navy-900 outline-none transition-[border-color,box-shadow] duration-200 ease-(--e-out) placeholder:text-slate-500";
const inputState = (error?: string) =>
  error
    ? "border-[#b91c1c] focus:shadow-[inset_0_0_0_1px_#b91c1c]"
    : "border-slate-400 focus:border-brand-500 focus:shadow-[inset_0_0_0_1px_var(--color-brand-500)]";

function Label({ htmlFor, children, required }: { htmlFor: string; children: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="flex items-start gap-1 text-sm leading-[1.5]">
      <span className="font-medium text-navy-900">{children}</span>
      {required ? (
        <span aria-hidden className="text-brand-500">
          *
        </span>
      ) : (
        <span className="ml-1 font-light text-slate-500">Optional</span>
      )}
    </label>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="rise-in text-sm leading-[1.5] font-light text-[#b91c1c]">
      {children}
    </p>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (data: FormData): Errors => {
    const e: Errors = {};
    if (!String(data.get("name") ?? "").trim()) e.name = "This field is required.";
    const email = String(data.get("email") ?? "").trim();
    if (!email) e.email = "This field is required.";
    else if (!EMAIL_RE.test(email)) e.email = "Please enter a valid email address.";
    if (!data.get("consent")) e.consent = "This field is required.";
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      // Shake each invalid field (400ms), then scroll to and focus the first one.
      const ids = { name: "name", email: "email", consent: "consent" } as const;
      const invalid = (Object.keys(e) as (keyof Errors)[])
        .map((k) => document.getElementById(ids[k]))
        .filter((el): el is HTMLElement => !!el);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        invalid.forEach((el) =>
          el.animate(
            [0, -6, 5, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
            { duration: 400, easing: "cubic-bezier(.22,1,.36,1)" },
          ),
        );
      }
      const first = invalid[0];
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => first?.focus({ preventScroll: true }), 400);
      return;
    }
    setStatus("submitting");
    // TODO: send `data` to your backend / email service here.
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearError = (key: keyof Errors) =>
    errors[key] && setErrors((e) => ({ ...e, [key]: undefined }));

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center gap-8 py-16 text-center md:min-h-[600px] lg:min-h-[669px]" role="status">
        <Image src="/figma/icon-success.svg" alt="" width={32} height={32} className="draw-in size-8" />
        <p className="rise-in text-sm leading-[1.5] font-light text-navy-900" style={{ animationDelay: "0.3s" }}>
          Thank you. Your request has been received.
        </p>
        <Link
          href="/"
          className="btn-primary rise-in flex h-[53px] w-full max-w-[280px] items-center justify-center border border-slate-400 bg-white px-6 text-sm leading-[1.5] font-medium text-navy-900"
          style={{ animationDelay: "0.45s" }}
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="flex flex-col gap-6 lg:gap-8" aria-busy={submitting}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-10 lg:grid-cols-3 lg:gap-x-16" data-stagger="70">
        <div className="flex scroll-mt-32 flex-col gap-3" data-anim="fade-up" data-delay="500">
          <Label htmlFor="name" required>
            Full Name
          </Label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Full Name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={() => clearError("name")}
            className={`${inputBase} ${inputState(errors.name)}`}
          />
          <FieldError id="name-error">{errors.name}</FieldError>
        </div>
        <div className="flex scroll-mt-32 flex-col gap-3" data-anim="fade-up" data-delay="500">
          <Label htmlFor="email" required>
            Email Address
          </Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email Address"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={() => clearError("email")}
            className={`${inputBase} ${inputState(errors.email)}`}
          />
          <FieldError id="email-error">{errors.email}</FieldError>
        </div>
        <div className="flex flex-col gap-3 md:col-span-2 lg:col-span-1" data-anim="fade-up" data-delay="500">
          <Label htmlFor="phone">Phone Number</Label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone Number"
            className={`${inputBase} ${inputState()}`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-x-10 lg:gap-x-16" data-stagger="70">
        <div className="flex flex-col gap-3" data-anim="fade-up" data-delay="700">
          <Label htmlFor="company">Company / Firm</Label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            placeholder="Company / Firm"
            className={`${inputBase} ${inputState()}`}
          />
        </div>
        <div className="flex flex-col gap-3" data-anim="fade-up" data-delay="700">
          <Label htmlFor="service">Service of interest</Label>
          <div className="relative">
            <select
              id="service"
              name="service"
              defaultValue=""
              className={`${inputBase} ${inputState()} peer appearance-none pr-12 invalid:text-slate-500`}
              required
            >
              <option value="" disabled>
                Select a service
              </option>
              {SERVICES.map((s) => (
                <option key={s} value={s} className="text-navy-900">
                  {s}
                </option>
              ))}
            </select>
            <Image
              src="/figma/chevron-down.svg"
              alt=""
              width={20}
              height={20}
              className="pointer-events-none absolute top-1/2 right-[15px] size-5 -translate-y-1/2 transition-transform duration-200 peer-focus:rotate-180"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3" data-anim="fade-up" data-delay="850">
        <Label htmlFor="message">Message</Label>
        <div className="relative">
          <textarea
            id="message"
            name="message"
            placeholder="Message"
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${inputBase} ${inputState()} block h-40 resize-none py-4 pb-10`}
          />
          <span
            aria-live="polite"
            className="font-numeric pointer-events-none absolute right-4 bottom-4 text-sm leading-[1.5] font-light text-slate-400"
          >
            {message.length} / {MAX_MESSAGE}
          </span>
        </div>
      </div>

      <div aria-hidden className="h-px w-full bg-navy-900/15" data-anim="line-x" data-delay="900" />

      <div
        className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-8"
        data-anim="fade-up"
        data-delay="950"
      >
        <div className="flex scroll-mt-32 flex-col gap-3">
          <label className="flex min-h-[53px] cursor-pointer items-center gap-3 text-sm leading-[1.5] font-light text-navy-900">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              onChange={() => clearError("consent")}
              className={`size-5 shrink-0 cursor-pointer appearance-none border bg-white bg-center bg-no-repeat transition-colors duration-200 checked:border-navy-900 checked:bg-navy-900 checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22><path d=%22M5 10.5l3.2 3.2L15 6.5%22 fill=%22none%22 stroke=%22white%22 stroke-width=%221.6%22/></svg>')] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ${errors.consent ? "border-[#b91c1c]" : "border-slate-400"}`}
            />
            I agree to be contacted regarding my request.
          </label>
          <FieldError id="consent-error">{errors.consent}</FieldError>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="bg-navy-gradient flex h-[53px] w-full shrink-0 items-center justify-center gap-2 px-6 text-sm leading-[1.5] font-medium text-white transition-[opacity,translate,filter] duration-250 hover:-translate-y-0.5 hover:brightness-125 active:scale-[0.98] disabled:translate-y-0 disabled:opacity-50 disabled:brightness-100 md:w-[280px]"
          style={{ "--grad-angle": "146deg" } as React.CSSProperties}
        >
          {submitting ? (
            <>
              Submitting
              <span className="loading-dots flex gap-[3px]" aria-hidden>
                <span className="size-[3px] rounded-full bg-white" />
                <span className="size-[3px] rounded-full bg-white" />
                <span className="size-[3px] rounded-full bg-white" />
              </span>
            </>
          ) : (
            "Submit Request"
          )}
        </button>
      </div>
    </form>
  );
}
