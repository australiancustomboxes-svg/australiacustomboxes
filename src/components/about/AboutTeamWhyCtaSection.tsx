import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

const PACKAGING_RANGE_ITEMS = [
  {
    id: "mailers",
    content: (
      <>
        <Link
          href="/custom-mailer-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          Custom mailer boxes
        </Link>{" "}
        for e-commerce and subscriptions
      </>
    ),
  },
  {
    id: "food-bakery",
    content: (
      <>
        <Link
          href="/custom-food-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          Custom food boxes
        </Link>{" "}
        and{" "}
        <Link
          href="/custom-bakery-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          custom bakery boxes
        </Link>{" "}
        for cafes and bakeries
      </>
    ),
  },
  {
    id: "rigid-gift",
    content: (
      <>
        <Link
          href="/custom-rigid-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          Custom rigid boxes
        </Link>{" "}
        and{" "}
        <Link
          href="/custom-gift-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          custom gift boxes
        </Link>{" "}
        for premium and corporate gifting
      </>
    ),
  },
  {
    id: "cosmetics-candle-retail",
    content: (
      <>
        <Link
          href="/custom-cosmetics-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          Custom cosmetics boxes
        </Link>
        ,{" "}
        <Link
          href="/custom-candle-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          custom candle boxes
        </Link>{" "}
        and{" "}
        <Link
          href="/custom-retail-boxes"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          custom retail boxes
        </Link>
      </>
    ),
  },
  {
    id: "bags-accessories",
    content: (
      <>
        <Link
          href="/custom-paper-bags"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          Custom paper bags
        </Link>{" "}
        and{" "}
        <Link
          href="/packaging-accessories"
          className="font-semibold text-[#041F49] underline decoration-[#B88B32]/50 underline-offset-4 hover:text-[#0A3974] hover:decoration-[#0A3974] transition-colors"
        >
          packaging accessories
        </Link>
      </>
    ),
  },
];

export default function AboutTeamWhyCtaSection() {
  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="w-full bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="site-container space-y-10 sm:space-y-12 lg:space-y-14">
        {/* 1. HOW WE WORK WITH YOU */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#041F49] sm:text-sm">
              OUR MELBOURNE TEAM
            </p>
            <h2
              id="how-we-work-heading"
              className="mt-2.5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#041F49] sm:text-4xl lg:text-[40px]"
            >
              How We Work With You
            </h2>
            <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-[#475569] sm:mt-5 sm:text-base">
              <p>
                We&apos;d rather tell you a box is the wrong choice than sell you
                the wrong box. If a stock box would do the job for less,
                we&apos;ll say so. If your product needs a thicker board or an
                insert to survive the post, we&apos;ll recommend it before you
                pay for a damaged first run.
              </p>
              <p>
                Our team works Monday to Friday, 9am to 5pm Melbourne time. Send
                us your product size, quantity and an idea of the look you want,
                and we&apos;ll reply with a recommendation and a price.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/get-a-quote"
                className="group inline-flex items-center gap-2 rounded-full bg-[#F2B329] px-6 py-3 text-sm font-bold text-[#041F49] shadow-sm transition-all duration-200 hover:bg-[#e3a51f] active:scale-95"
              >
                <span>Get a Free Quote</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[2.2] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-gray-200/60 bg-[#F3F5F8] shadow-sm">
              <Image
                src="/images/about/acb-team.jpg"
                alt="Australian Custom Boxes Melbourne packaging team working in studio"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </div>
        </div>

        {/* 2. Our Packaging Range Card */}
        <div className="overflow-hidden rounded-2xl border border-gray-200/70 bg-[#F6F7F9]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="p-6 sm:p-9 lg:col-span-5 lg:p-11">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#041F49] sm:text-3xl">
                Our Packaging Range
              </h2>
              <ul className="mt-5 space-y-3.5 sm:mt-6">
                {PACKAGING_RANGE_ITEMS.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B88B32]"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span className="text-[15px] font-medium leading-snug text-[#334155] sm:text-base">
                      {item.content}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="px-4 pb-6 sm:px-6 sm:pb-8 lg:col-span-7 lg:py-6 lg:pr-8 lg:pl-2">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#EEF0F3]">
                <Image
                  src="/images/about/acb-why-boxes.jpg"
                  alt="Custom printed floral mailer box, navy rigid gift box, and kraft box crafted by Australian Custom Boxes"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Gold CTA Strip */}
        <div className="rounded-2xl bg-[#F2B329] px-6 py-7 shadow-sm sm:px-10 sm:py-8 lg:px-12 lg:py-9">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-2xl font-extrabold leading-[1.15] tracking-tight text-[#041F49] sm:text-3xl">
                Ready to Create Your Custom Packaging?
              </h2>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#041F49]/85 sm:text-[15px]">
                Send your box size and quantity Monday to Friday, 9am–5pm
                Melbourne time — we&apos;ll reply within 2 working hours with a
                recommendation and price.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/get-a-quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#041F49] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#082E63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#041F49] sm:w-auto sm:text-[15px]"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
