import React from "react";
import Image from "next/image";

const features = [
  {
    title: "Accurate Box Sizing",
    description:
      "We size every box to the millimetre from your inside dimensions. Flaps close cleanly, products don't rattle, and you don't pay Australia Post to ship empty space.",
  },
  {
    title: "On-Time Delivery",
    description:
      "Production takes 6–8 business days after design approval. We confirm your dispatch date in writing, so your launch or promotion stays on track.",
  },
  {
    title: "Dedicated Support",
    description:
      "One packaging specialist looks after your order from quote to delivery. If something isn't right when your boxes arrive, we make it right.",
  },
  {
    title: "Made in Australia",
    description:
      "Local production lets us control board, print and finishing, with no sea freight, customs delays or import fees.",
  },
] as const;

/**
 * Homepage trust section — Figma: "Trusted Custom Box Manufacturer in Australia".
 * Left copy + 2×2 feature grid, right product photograph (730×629).
 */
export const SustainabilitySection: React.FC = () => {
  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="w-full bg-white py-10 sm:py-12 lg:py-8"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,650px)] lg:gap-10 xl:gap-12">
          <div className="min-w-0">
            <h2
              id="sustainability-heading"
              className="max-w-[16ch] text-[#041F49] font-extrabold tracking-[-0.02em] text-[30px] sm:text-[36px] lg:text-[36px] xl:text-[40px] leading-[1.08]"
            >
              Trusted Custom Box Manufacturer in Australia
            </h2>

            <div className="mt-5 lg:mt-4 max-w-[540px] space-y-4 lg:space-y-3 text-[14.5px] sm:text-[15.5px] lg:text-[14px] leading-[1.65] lg:leading-[1.5] text-[#5B677A] font-normal">
              <p>
                Australian Custom Boxes has made custom packaging for Australian businesses since 2019. Our team
                handles every step, from sizing and artwork to proofing, printing and delivery. The box you approve on
                screen is the box that arrives at your door.
              </p>
              <p>
                We agree on a delivery date before production starts and keep you updated until your boxes ship.
              </p>
            </div>

            <div className="mt-8 lg:mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-6 gap-y-7 sm:gap-y-8 lg:gap-y-4 max-w-[640px]">
              {features.map((feature) => (
                <div key={feature.title}>
                  <h3 className="text-[#041F49] font-bold text-[16px] sm:text-[17px] lg:text-[15px] leading-snug tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-2 lg:mt-1.5 text-[13.5px] sm:text-[14px] lg:text-[13px] leading-[1.6] lg:leading-[1.45] text-[#5B677A]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full aspect-[730/629] overflow-hidden rounded-[18px] bg-[#F4EFE6] shadow-[0_18px_40px_-18px_rgba(4,31,73,0.28)]">
            <Image
              src="/images/home/trusted-custom-box-manufacturer.jpg"
              alt="Australian Custom Boxes packaging: open mailer, gable box, candle box and cupcake carrier"
              fill
              sizes="(max-width: 1024px) 100vw, 730px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
