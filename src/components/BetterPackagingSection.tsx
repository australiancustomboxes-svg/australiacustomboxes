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
 * Sits between the trusted-manufacturer block and the portfolio.
 */
export const BetterPackagingSection: React.FC = () => {
  return (
    <section
      id="better-packaging"
      aria-labelledby="better-packaging-heading"
      className="w-full bg-white"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      <div className="bg-[#0A3974] rounded-bl-[72px] sm:rounded-bl-[140px] lg:rounded-bl-[200px]">
        <div className="site-container text-center pt-12 pb-12 sm:pt-16 sm:pb-16 lg:pt-[72px] lg:pb-[68px]">
          <h2
            id="better-packaging-heading"
            className="text-white font-normal tracking-[-0.03em] text-[30px] sm:text-[38px] lg:text-[46px] leading-[1.15]"
          >
            Better packaging.{" "}
            <span className="italic text-[#F2BE44]">Better future.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[760px] text-[14px] sm:text-[15.5px] leading-[1.65] text-white/80">
            Good packaging shouldn&apos;t cost the planet. Our custom cardboard boxes are made in Australia from
            recyclable corrugated cardboard, natural kraft and paperboard, printed with soy-based inks, so your boxes
            look premium and still go in the kerbside recycling bin.
          </p>
        </div>
      </div>

      <div className="site-container pt-8 sm:pt-10 lg:pt-12 pb-6 sm:pb-8">
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-x-5 gap-y-8 sm:gap-x-6 sm:gap-y-9 lg:gap-x-7 lg:gap-y-10 list-none m-0 p-0">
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
                      ? "m-0 w-full sm:w-[calc(50%-0.75rem)] sm:mx-auto lg:w-full lg:mx-0"
                      : "m-0"
                  }
                >
                  <div className="relative aspect-[1651/953] overflow-hidden rounded-tr-[42px] sm:rounded-tr-[56px] lg:rounded-tr-[72px] bg-[#F6EBE6]">
                    <Image
                      src={material.image}
                      alt={material.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-3.5 sm:mt-4 text-center text-[15px] sm:text-[16px] lg:text-[17px] font-bold leading-snug text-[#111827]">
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
