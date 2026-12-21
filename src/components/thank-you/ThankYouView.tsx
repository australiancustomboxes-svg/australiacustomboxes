"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import ContactSocialPillBar from "@/components/shared/ContactSocialPillBar";

export interface StoredQuoteSummary {
  kind?: "quote" | "newsletter";
  name?: string;
  boxType?: string;
  quantity?: string;
  referenceId?: string;
}

const NEXT_STEPS = [
  {
    step: "01",
    title: "Expert Spec Review",
    description:
      "We check dimensions, board strength and finish options for your product.",
  },
  {
    step: "02",
    title: "Pricing & Bulk Tiers",
    description:
      "Receive transparent pricing and volume breaks straight to your inbox.",
  },
  {
    step: "03",
    title: "Free Dieline & 3D Mockup",
    description:
      "Approve your digital proof before production begins in 6–8 business days.",
  },
] as const;

export default function ThankYouView() {
  const [quoteSummary, setQuoteSummary] = useState<StoredQuoteSummary | null>(
    null
  );

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("acb_last_quote");
      if (!raw) return;
      const parsed = JSON.parse(raw) as StoredQuoteSummary;
      if (parsed && typeof parsed === "object") {
        queueMicrotask(() => {
          setQuoteSummary(parsed);
        });
      }
    } catch {
      // Ignore storage access errors in private browsing modes
    }
  }, []);

  return (
    <section
      aria-labelledby="thank-you-heading"
      className="relative w-full bg-white pb-12 sm:pb-16 lg:pb-20 overflow-hidden"
    >
      {/* Full-Bleed Edge-to-Edge Studio Backdrop matching box photography edges */}
      <div
        className="relative w-full"
        style={{
          background:
            "linear-gradient(90deg, #F1EDE2 0%, #F4F0E5 50%, #E6E0D2 100%)",
        }}
      >
        <div className="relative mx-auto w-full max-w-[880px] aspect-[16/9]">
          <Image
            src="/images/thank-you/acb-thank-you-boxes.jpg"
            alt="Australian Custom Boxes navy and kraft mailer boxes with gold crinkle shred and Thank You card"
            fill
            priority
            sizes="(min-width: 1024px) 880px, 100vw"
            className="object-cover object-top"
            style={{
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
            }}
          />
        </div>

        {/* Full-Width Bottom Smooth Fade from Studio Surface into Pure White */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 lg:h-32"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.86) 65%, #FFFFFF 100%)",
          }}
        />
      </div>

      {/* Subtle Bottom-Corner Decorative Waves matching Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-32 sm:w-52 h-10 sm:h-14 bg-[#041F49] rounded-tr-[80px] opacity-95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-36 sm:w-56 h-10 sm:h-16 bg-[#F2B329] rounded-tl-[100px] opacity-90"
      />

      {/* Main Confirmation UI Components */}
      <div className="site-container relative z-10 -mt-12 sm:-mt-20 lg:-mt-24">
        <div className="mx-auto max-w-[820px] text-center">
          {/* 1. Big Bold Heading ("Thank You!") */}
          <div className="relative inline-flex items-center justify-center">
            <h1
              id="thank-you-heading"
              className="text-[46px] sm:text-[64px] lg:text-[74px] font-black tracking-[-0.03em] leading-none text-[#041F49] drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]"
            >
              Thank <span className="text-[#F2B329]">You!</span>
            </h1>

            {/* Gold Burst Rays (Top Right Sparkle Accent) */}
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="hidden sm:block absolute -top-3 -right-9 w-8 h-8 text-[#F2B329]"
              aria-hidden="true"
            >
              <path
                d="M6 16L18 6M11 22L27 16M13 29L25 27"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* 2. Gold Confirmation Pill Banner */}
          <div className="mt-5 flex justify-center">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F6CA65] via-[#F2B329] to-[#F6CA65] px-5 py-2.5 sm:px-7 sm:py-3 shadow-[0_12px_28px_-8px_rgba(242,179,41,0.55)]">
              <CheckCircle2
                className="w-5 h-5 text-[#041F49] stroke-[2.3] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[13px] sm:text-[15.5px] font-bold text-[#041F49] tracking-tight">
                {quoteSummary?.kind === "newsletter"
                  ? "You're subscribed! Thanks for joining our newsletter."
                  : "Your quote request has been submitted successfully!"}
              </span>
            </div>
          </div>

          {/* Optional Personalized Quote Summary Badge */}
          {quoteSummary?.referenceId && (
            <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#DCE4EF] bg-[#F8FAFD] px-4 py-2 text-[12.5px] sm:text-[13px] text-[#082E63] shadow-2xs">
              <Sparkles
                className="w-3.5 h-3.5 text-[#F2B329] shrink-0"
                aria-hidden="true"
              />
              <span>
                {quoteSummary.name ? (
                  <>
                    Thanks, <strong>{quoteSummary.name}</strong> —{" "}
                  </>
                ) : null}
                Reference <strong>#{quoteSummary.referenceId}</strong>
                {quoteSummary.boxType &&
                quoteSummary.boxType !== "Select a style" ? (
                  <> for {quoteSummary.boxType}</>
                ) : null}
                {quoteSummary.quantity ? (
                  <> ({quoteSummary.quantity} units)</>
                ) : null}
              </span>
            </div>
          )}

          {/* 3. Response Promise Text with Curved Gold Underline */}
          <p className="mt-5 sm:mt-6 mx-auto max-w-[540px] text-[15px] sm:text-[17px] leading-[1.6] text-[#334155] font-normal">
            Our packaging expert will review your details and get back to you
            within{" "}
            <span className="relative inline-block font-extrabold text-[#041F49] whitespace-nowrap">
              2 working hours.
              <svg
                viewBox="0 0 180 12"
                fill="none"
                className="absolute left-0 -bottom-1.5 w-full h-2.5 text-[#F2B329]"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9.5C52 2.5 128 1.5 178 6.5"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </p>

          {/* 4. What Happens Next Mini Cards */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 text-left">
            {NEXT_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E5EBF5] bg-[#FAFBFD] p-5 shadow-[0_8px_24px_-12px_rgba(4,31,73,0.08)]"
              >
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-[1.8px] text-[#B88B32] mb-1.5">
                  Step {item.step}
                </span>
                <h2 className="text-[14.5px] font-bold text-[#041F49] mb-1">
                  {item.title}
                </h2>
                <p className="text-[12.5px] text-[#475569] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* 5. Contact & Social Info Pill Bar */}
          <ContactSocialPillBar />

          {/* 6. Helpful Next Action Buttons */}
          <div className="mt-8 pb-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/custom-packaging"
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#041F49] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#082E63]"
            >
              <span>Explore Custom Packaging</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/get-a-quote"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-6 py-3.5 text-sm font-semibold text-[#041F49] transition-colors hover:border-[#041F49] hover:bg-[#F8FAFD]"
            >
              Submit Another Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
