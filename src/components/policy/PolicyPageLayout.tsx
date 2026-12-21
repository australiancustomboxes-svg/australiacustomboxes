import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, Phone, ShieldCheck } from "lucide-react";
import type { PolicyDocumentData } from "@/config/policyPagesData";
import { siteConfig } from "@/config/site";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";
import LinkedText from "@/components/shared/LinkedText";

interface PolicyPageLayoutProps {
  policy: PolicyDocumentData;
}

const ALL_POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Return Policy", href: "/return-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
] as const;

export default function PolicyPageLayout({ policy }: PolicyPageLayoutProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.australiancustomboxes.com.au/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: policy.breadcrumbLabel,
        item: policy.canonicalUrl,
      },
    ],
  };

  const sidebarHeading = policy.sidebarLinksTitle ?? "Our Policies";
  const sidebarNavLinks = policy.sidebarLinks ?? ALL_POLICY_LINKS;

  return (
    <div className="w-full bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {policy.extraSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(policy.extraSchema),
          }}
        />
      )}

      {/* 1. Compact Navy Policy Header */}
      <section className="w-full bg-[#041F49] text-white py-10 sm:py-14 lg:py-16">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[12px] sm:text-[12.5px] text-white/75 mb-5 font-light"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/45">
              &gt;
            </span>
            <span className="text-white font-medium">
              {policy.breadcrumbLabel}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[2.4px] text-[#F2B329]">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              {policy.badgeLabel ?? "Australian Custom Boxes Policy"}
            </span>
            {policy.lastUpdated && (
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-[11.5px] font-medium text-white/85">
                Last updated: {policy.lastUpdated}
              </span>
            )}
          </div>

          <h1 className="text-white text-[34px] sm:text-[44px] lg:text-[52px] font-bold tracking-tight leading-[1.08]">
            {policy.h1}
          </h1>

          {/* At a Glance Callout */}
          <div className="mt-6 max-w-4xl rounded-2xl border border-white/15 bg-white/[0.07] p-5 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#F2B329] mb-2">
              At a Glance
            </p>
            <div className="space-y-2 text-[14px] sm:text-[15.5px] leading-relaxed text-white/90 font-light">
              {policy.atAGlance.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two-Column Policy Content */}
      <section className="w-full bg-white py-12 sm:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Left Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 space-y-5">
              <div className="rounded-2xl border border-[#DCE4EF] bg-[#F8FAFD] p-5">
                <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#041F49] mb-3">
                  On This Page
                </p>
                <nav aria-label="Policy sections">
                  <ul className="space-y-2 text-[13px]">
                    {policy.sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="block py-1 text-[#475569] hover:text-[#041F49] hover:font-semibold transition-colors"
                        >
                          {sec.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="rounded-2xl border border-[#F0E7DB] bg-[#FAF6F0] p-5">
                <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#B88B32] mb-3">
                  {sidebarHeading}
                </p>
                <ul className="space-y-2 text-[13px]">
                  {sidebarNavLinks.map((link) => {
                    const isActive = `/${policy.slug}` === link.href;
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={`block py-1 transition-colors ${
                            isActive
                              ? "font-bold text-[#041F49]"
                              : "text-[#475569] hover:text-[#041F49]"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#041F49] text-white p-5">
                <p className="text-[14px] font-bold mb-1">
                  Questions About Your Order?
                </p>
                <p className="text-[12.5px] text-white/75 leading-relaxed mb-4">
                  Melbourne team available Monday–Friday, 9am–5pm AEST/AEDT.
                </p>
                <div className="space-y-2 text-[12.5px] mb-4">
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2 hover:text-[#F2B329] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-2 hover:text-[#F2B329] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </div>
                <Link
                  href="/contact-us"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#F2B329] hover:bg-[#e3a51f] px-4 py-2 text-[12.5px] font-bold text-[#041F49] transition-colors"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>

            {/* Right Legal Document Content */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-6">
              {policy.sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 rounded-2xl border border-[#E5EBF5] bg-white p-6 sm:p-8 shadow-[0_6px_24px_-14px_rgba(4,31,73,0.1)]"
                >
                  <h2 className="text-[20px] sm:text-[22px] font-extrabold text-[#041F49] tracking-tight mb-3.5">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs && (
                    <div className="space-y-3 text-[14.5px] sm:text-[15.5px] leading-[1.7] text-[#334155]">
                      {sec.paragraphs.map((p) => (
                        <p key={p}><LinkedText text={p} /></p>
                      ))}
                    </div>
                  )}

                  {sec.table && (
                    <div className="my-5 overflow-x-auto rounded-xl border border-[#DCE4EF]">
                      <table className="w-full min-w-[540px] text-left border-collapse">
                        <thead>
                          <tr className="bg-[#041F49] text-white">
                            {sec.table.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className="px-4 py-3 text-[11.5px] font-bold uppercase tracking-wider"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5EBF5] text-[13.5px] sm:text-[14px]">
                          {sec.table.rows.map((row) => (
                            <tr
                              key={row[0]}
                              className="odd:bg-white even:bg-[#F8FAFD]"
                            >
                              {row.map((cell, cellIdx) => (
                                <td
                                  key={`${row[0]}-${cellIdx}`}
                                  className={`px-4 py-3 align-top leading-relaxed ${
                                    cellIdx === 0
                                      ? "font-semibold text-[#041F49] whitespace-nowrap"
                                      : "text-[#334155]"
                                  }`}
                                >
                                  <LinkedText text={cell} />
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="mt-3.5 space-y-2.5 text-[14.5px] sm:text-[15px] text-[#334155]">
                      {sec.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#B88B32] stroke-[2.5] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span className="leading-[1.6]"><LinkedText text={bullet} /></span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.faqs && (
                    <dl className="mt-4 divide-y divide-[#E5EBF5] border-t border-[#E5EBF5]">
                      {sec.faqs.map((faq) => (
                        <div key={faq.question} className="py-4">
                          <dt className="text-[15.5px] sm:text-[16px] font-bold text-[#041F49] mb-1.5">
                            {faq.question}
                          </dt>
                          <dd className="text-[14px] sm:text-[14.5px] text-[#334155] leading-[1.65]">
                            <LinkedText text={faq.answer} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {sec.afterParagraphs && (
                    <div className="mt-4 space-y-3 text-[14.5px] sm:text-[15px] leading-[1.7] text-[#334155]">
                      {sec.afterParagraphs.map((p) => (
                        <p key={p}><LinkedText text={p} /></p>
                      ))}
                    </div>
                  )}

                  {sec.relatedLinks && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {sec.relatedLinks.map((rl) => (
                        <Link
                          key={rl.href}
                          href={rl.href}
                          className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#041F49] underline decoration-[#B88B32]/60 underline-offset-4 hover:text-[#0A3974]"
                        >
                          <span>{rl.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BrandBuilderCtaSection compact />
    </div>
  );
}
