import React from "react";
import Image from "next/image";

const materials = [
  {
    name: "Natural Kraft",
    image: "/images/materials/natural-kraft.jpg",
    alt: "Unbleached natural kraft paperboard sheet",
  },
  {
    name: "Paperboard",
    image: "/images/materials/paperboard.jpg",
    alt: "White paperboard sheet with a curled corner",
  },
  {
    name: "Rigid stock",
    image: "/images/materials/rigid-stock.jpg",
    alt: "Thick rigid paperboard stock",
  },
  {
    name: "Corrugated Cardboard",
    image: "/images/materials/corrugated-cardboard.jpg",
    alt: "Fluted corrugated cardboard sheet",
  },
  {
    name: "Foam Inserts",
    image: "/images/materials/foam-inserts.jpg",
    alt: "Custom cut black foam insert",
  },
] as const;

/**
 * Homepage materials band — Figma: "Better packaging. Better future."
 * Contained navy banner with sweeping top-left curve and overlapping 3+2 material cards.
 */
export const BetterPackagingSection: React.FC = () => {
  return (
    <section
      id="better-packaging"
      aria-labelledby="better-packaging-heading"
      className="w-full bg-white py-8 sm:py-10 lg:py-12"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      {/* Contained Navy Banner (matches sleek Figma margins & top-left curve) */}
      <div className="mx-auto w-full max-w-[1760px] px-3 sm:px-5 lg:px-8">
        <div className="bg-[#0A3974] rounded-tl-[64px] sm:rounded-tl-[120px] lg:rounded-tl-[185px] pt-9 pb-24 sm:pt-11 sm:pb-28 lg:pt-12 lg:pb-32 px-5 sm:px-10">
          <div className="mx-auto max-w-[820px] text-center">
            <h2
              id="better-packaging-heading"
              className="text-white font-light tracking-[-0.025em] text-[26px] sm:text-[32px] lg:text-[38px] leading-[1.15]"
            >
              Better packaging.{" "}
              <span className="italic text-[#F2BE44] font-normal">
                Better future.
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[740px] text-[12.5px] sm:text-[13.5px] lg:text-[14px] leading-[1.6] text-white/85 font-light">
              Good packaging shouldn&apos;t cost the planet. Our custom cardboard boxes are made in
              Australia from recyclable corrugated cardboard, natural kraft and paperboard, printed
              with soy-based inks, so your boxes look premium and still go in the kerbside recycling
              bin.
            </p>
          </div>
        </div>
      </div>

      {/* Overlapping Sleek 3 + 2 Cards Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1060px] px-5 sm:px-8 -mt-16 sm:-mt-20 lg:-mt-24 pb-2 sm:pb-4">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-5 gap-y-6 sm:gap-x-6 sm:gap-y-7 list-none m-0 p-0">
          {materials.map((material, index) => {
            const desktopSpan =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                  ? "lg:col-span-2 lg:col-start-2"
                  : "sm:col-span-2 lg:col-span-2 lg:col-start-4";

            return (
              <li key={material.name} className={`min-w-0 ${desktopSpan}`}>
                <figure
                  className={
                    index === materials.length - 1
                      ? "m-0 w-full sm:w-[calc(50%-0.75rem)] sm:mx-auto lg:w-full lg:mx-0 group"
                      : "m-0 group"
                  }
                >
                  <div className="relative aspect-[1651/953] overflow-hidden rounded-tr-[36px] sm:rounded-tr-[44px] lg:rounded-tr-[52px] bg-[#FBF0EB] shadow-[0_12px_28px_-12px_rgba(4,31,73,0.16)] border border-[#041F49]/[0.06]">
                    <Image
                      src={material.image}
                      alt={material.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 340px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-2.5 sm:mt-3 text-center text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-bold leading-snug text-[#041F49]">
                    {material.name}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default BetterPackagingSection;
