"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Upload,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  FileCheck,
} from "lucide-react";
import { HoneypotField } from "@/components/security/HoneypotField";
import { generateFormToken, verifySubmission } from "@/lib/security/anti-bot";
import { sanitizePlainText } from "@/lib/security/sanitize";
import { siteConfig } from "@/config/site";
import { describeArtwork, submitLead } from "@/lib/forms/web3forms";

type DimensionUnit = "in" | "cm" | "mm";
type PrintedSides = "Outside" | "Inside" | "Inside & Outside" | "No Print";

const boxStyles = [
  "Select a style",
  "Custom Mailer Boxes",
  "Custom Food Boxes",
  "Custom Bakery Boxes",
  "Custom Candle Boxes",
  "Custom Retail Boxes",
  "Custom Rigid Boxes",
  "Custom Cosmetics Boxes",
  "Custom Folding Cartons",
  "Custom Gift Boxes",
  "Packaging Accessories",
  "Custom Paper Bags",
  "Heavy Duty Corrugated Mailer",
  "Magnetic Closure Boxes",
  "Other / Custom Style",
];

const finishOptions = [
  "Lamination",
  "Emboss",
  "Deboss",
  "Spot UV",
  "Foil Stamping",
];

interface QuoteFormSectionProps {
  variant?: "homepage" | "page";
  categoryTitle?: string;
  defaultBoxStyle?: string;
}

/**
 * QuoteFormSection
 * "Get your custom packaging quote."
 * - homepage: White band placed below Product Types on homepage (or mid-category on category pages)
 * - page: Dedicated /get-a-quote Figma split layout (deep navy left/top canvas + floating white form card)
 */
export const QuoteFormSection: React.FC<QuoteFormSectionProps> = ({
  variant = "homepage",
  categoryTitle,
  defaultBoxStyle,
}) => {
  const isStandalonePage = variant === "page";
  const router = useRouter();
  const formSessionRef = useRef<{ token: string; timestamp: number } | null>(
    null
  );

  const styleOptions =
    defaultBoxStyle && !boxStyles.includes(defaultBoxStyle)
      ? [boxStyles[0], defaultBoxStyle, ...boxStyles.slice(1)]
      : boxStyles;

  // Form State
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [boxType, setBoxType] = useState(defaultBoxStyle || boxStyles[0]);
  const [quantity, setQuantity] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [unit, setUnit] = useState<DimensionUnit>("in");

  const [printedSides, setPrintedSides] = useState<PrintedSides>("Outside");
  const [selectedFinishes, setSelectedFinishes] = useState<string[]>([]);
  const [artworkFile, setArtworkFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    formSessionRef.current = generateFormToken();
  }, []);

  const toggleFinish = (finish: string) => {
    setSelectedFinishes((prev) =>
      prev.includes(finish)
        ? prev.filter((item) => item !== finish)
        : [...prev, finish]
    );
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArtworkFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = sanitizePlainText(name);
    const cleanEmail = sanitizePlainText(email);
    const cleanPhone = sanitizePlainText(phone);
    const cleanQuantity = sanitizePlainText(quantity);
    const cleanMessage = sanitizePlainText(message);

    if (!cleanName || !cleanEmail || !cleanPhone) {
      setFormError("Please fill in your name, email, and phone number.");
      return;
    }

    const antiBot = verifySubmission({
      honeypot,
      loadedAt: formSessionRef.current?.timestamp,
      token: formSessionRef.current?.token,
      message: cleanMessage,
    });

    if (antiBot.isSpam) {
      setFormError(
        antiBot.reason || "Unable to verify submission. Please try again."
      );
      return;
    }

    setIsSubmitting(true);

    const referenceId = `ACB-${Math.floor(100000 + Math.random() * 900000)}`;
    const chosenStyle = boxType === boxStyles[0] ? "" : boxType;
    const dimensions = [length, width, height].some((v) => v.trim())
      ? `${length || "?"} × ${width || "?"} × ${height || "?"} ${unit}`
      : "";

    const result = await submitLead({
      subject: `New quote request${chosenStyle ? `: ${chosenStyle}` : ""} (${referenceId})`,
      formName: isStandalonePage
        ? "Get a Quote page"
        : categoryTitle
          ? `Category page quote form (${categoryTitle})`
          : "Homepage quote form",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      fields: {
        "Reference": referenceId,
        "Company": sanitizePlainText(company),
        "Box style": chosenStyle,
        "Quantity": cleanQuantity,
        "Dimensions (L × W × H)": dimensions,
        "Printed sides": printedSides,
        "Finishes": selectedFinishes.join(", "),
        "Artwork": describeArtwork(artworkFile),
        "Message": cleanMessage,
      },
    });

    if (!result.ok) {
      setIsSubmitting(false);
      setFormError(result.error ?? "Something went wrong. Please try again.");
      return;
    }

    try {
      sessionStorage.setItem(
        "acb_last_quote",
        JSON.stringify({
          name: cleanName,
          boxType,
          quantity: cleanQuantity,
          referenceId,
        })
      );
    } catch {
      // Ignore storage errors if disabled
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
    router.push("/thank-you/");
  };

  const HeadingTag = isStandalonePage ? "h1" : "h2";

  const isCategoryEmbedded = Boolean(categoryTitle) && !isStandalonePage;
  const isHomepage = !isStandalonePage && !isCategoryEmbedded;

  return (
    <section
      id="get-a-quote"
      aria-labelledby="quote-heading"
      className={
        isStandalonePage
          ? "w-full bg-white pb-14 sm:pb-20 lg:py-16 relative z-20 overflow-hidden"
          : isCategoryEmbedded
          ? "w-full bg-[#F4F7FB] py-14 sm:py-20 lg:py-24 border-t border-b border-[#E2E8F0] relative z-20"
          : "w-full bg-white py-10 sm:py-14 lg:py-8 border-t border-b border-[#E5EBF5] shadow-[0_24px_48px_-8px_rgba(4,31,73,0.16),0_12px_24px_-4px_rgba(4,31,73,0.10)] relative z-20"
      }
    >
      {isStandalonePage ? (
        /* Desktop Dark Navy Split Backdrop extending behind left column & upper-left of floating form card */
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 left-0 w-[56%] xl:w-[54%] h-[80%] bg-[#041F49] pointer-events-none"
        />
      ) : (
        /* Bottom Ambient Shadow Drop matching Homepage Figma section */
        <div
          className="absolute top-full left-0 right-0 h-14 bg-gradient-to-b from-[#041F49]/[0.10] via-[#041F49]/[0.03] to-transparent pointer-events-none"
          aria-hidden="true"
        />
      )}
      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
          {/* =========================================================
              LEFT COLUMN: Brand Value Proposition, Steps & Contacts
              100% Faithful to Figma Screenshot
             ========================================================= */}
          <div
            className={`lg:col-span-5 flex flex-col ${
              isStandalonePage
                ? "bg-[#041F49] lg:bg-transparent -mx-6 px-6 py-10 sm:-mx-8 sm:px-8 sm:py-12 md:-mx-11 md:px-11 lg:mx-0 lg:px-0 lg:py-8"
                : "pt-1"
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2 mb-3.5">
              <div
                className="w-[6px] h-[6px] bg-[#F2B329] rotate-45 shrink-0"
                aria-hidden="true"
              />
              <span
                className={`text-[11px] font-bold uppercase tracking-[2.6px] ${
                  isStandalonePage ? "text-white/80" : "text-[#082E63]/75"
                }`}
                style={{
                  fontFamily:
                    "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                }}
              >
                FREE {categoryTitle ? `${categoryTitle.toUpperCase()} QUOTE` : "QUOTE"}
              </span>
            </div>

            {/* Headline: 3-line Figtree typographic lockup matching Figma */}
            <HeadingTag
              id="quote-heading"
              className={`text-[36px] sm:text-[44px] lg:text-[48px] xl:text-[52px] font-normal tracking-[-0.02em] leading-[1.08] ${
                isHomepage ? "mb-6 lg:mb-4" : "mb-6"
              } ${
                isStandalonePage ? "text-white" : "text-[#082E63]"
              }`}
              style={{
                fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
              }}
            >
              {categoryTitle ? "Get your custom" : "Get your custom"}
              <br />
              <span
                className="italic text-[#F2B329]"
                style={{
                  fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                }}
              >
                {categoryTitle ? categoryTitle.replace(/^Custom\s+/i, "").toLowerCase() : "packaging"}
              </span>
              <br />
              <span
                className="italic text-[#F2B329]"
                style={{
                  fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                }}
              >
                quote.
              </span>
            </HeadingTag>

            {/* Subtitle */}
            <p
              className={`text-[14px] sm:text-[15px] lg:text-[15.5px] leading-[1.62] font-normal ${
                isHomepage ? "mb-8 sm:mb-9 lg:mb-5" : "mb-8 sm:mb-9"
              } max-w-[430px] ${
                isStandalonePage ? "text-white/80" : "text-[#082E63]/75"
              }`}
              style={{
                fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
              }}
            >
              {isHomepage ? (
                <>
                  Share a few details. Rough numbers are fine. We&apos;ll reply
                  with pricing, a material recommendation and your free 3D
                  mockup within one business day.
                </>
              ) : (
                <>
                  Share a few details. Rough numbers are fine. We&apos;ll come
                  back with pricing, a material recommendation and your free 3D
                  mockup.
                </>
              )}
            </p>

            {/* Numbered Steps: 01, 02, 03 (Stacked vertically as in Figma) */}
            <div
              className={`${
                isHomepage
                  ? "space-y-6 sm:space-y-7 lg:space-y-4 mb-8 sm:mb-9 lg:mb-5"
                  : "space-y-6 sm:space-y-7 mb-8 sm:mb-9"
              } max-w-[420px]`}
            >
              {/* Step 01 */}
              <div>
                <span
                  className="block text-[#F2B329] text-[13px] sm:text-[14px] font-bold tracking-wide mb-1"
                  style={{
                    fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                  }}
                >
                  01
                </span>
                <p
                  className={`text-[13.5px] sm:text-[14px] leading-[1.5] font-normal ${
                    isStandalonePage ? "text-white/85" : "text-[#082E63]/85"
                  }`}
                >
                  We review your specs and suggest the best board, style and
                  print.
                </p>
              </div>

              {/* Step 02 */}
              <div>
                <span
                  className="block text-[#F2B329] text-[13px] sm:text-[14px] font-bold tracking-wide mb-1"
                  style={{
                    fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                  }}
                >
                  02
                </span>
                <p
                  className={`text-[13.5px] sm:text-[14px] leading-[1.5] font-normal ${
                    isStandalonePage ? "text-white/85" : "text-[#082E63]/85"
                  }`}
                >
                  You get a clear quote, with bulk pricing tiers if you need
                  them.
                </p>
              </div>

              {/* Step 03 */}
              <div>
                <span
                  className="block text-[#F2B329] text-[13px] sm:text-[14px] font-bold tracking-wide mb-1"
                  style={{
                    fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                  }}
                >
                  03
                </span>
                <p
                  className={`text-[13.5px] sm:text-[14px] leading-[1.5] font-normal ${
                    isStandalonePage ? "text-white/85" : "text-[#082E63]/85"
                  }`}
                >
                  Approve your 3D mockup and proof, and production begins.
                </p>
              </div>
            </div>

            {/* Direct Contact Links (Sitting directly below Step 03 with exact Figma spacing) */}
            <div
              className={`${
                isHomepage ? "space-y-3.5 lg:space-y-2" : "space-y-3.5"
              } text-[13.5px] font-medium ${
                isStandalonePage ? "text-white" : "text-[#082E63]"
              }`}
            >
              <Link
                href="/contact-us"
                className="flex items-center gap-2.5 hover:text-[#F2B329] transition-colors font-semibold"
              >
                <Phone
                  className={`w-4 h-4 stroke-[2] ${
                    isStandalonePage ? "text-white/85" : "text-[#082E63]/80"
                  }`}
                />
                <span>Contact our team</span>
              </Link>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 hover:text-[#F2B329] transition-colors font-semibold"
              >
                <Mail
                  className={`w-4 h-4 stroke-[2] ${
                    isStandalonePage ? "text-white/85" : "text-[#082E63]/80"
                  }`}
                />
                <span>{siteConfig.contact.email}</span>
              </a>

              <div
                className={`flex items-center gap-2.5 font-normal ${
                  isStandalonePage ? "text-white/75" : "text-[#082E63]/75"
                }`}
              >
                <MapPin
                  className={`w-4 h-4 stroke-[2] ${
                    isStandalonePage ? "text-white/85" : "text-[#082E63]/80"
                  }`}
                />
                <span>Packaging for Australian brands</span>
              </div>
            </div>
          </div>

          {/* =========================================================
              RIGHT COLUMN: 3-Step Interactive Quote Request Form
              100% Faithful to Figma Screenshot
             ========================================================= */}
          <div
            className={`lg:col-span-7 w-full ${
              isStandalonePage
                ? "bg-white rounded-[8px] sm:rounded-[10px] border border-[#E5EBF5] border-t-[3px] border-t-[#F2B329] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-15px_rgba(4,31,73,0.18)] lg:mt-4"
                : ""
            }`}
          >
            {/* Top Gold Accent Bar (rendered on homepage flat layout; standalone page uses card top border) */}
            {!isStandalonePage && (
              <div
                className={`w-full h-[3px] bg-[#F2B329] rounded-full ${
                  isHomepage ? "mb-8 lg:mb-5" : "mb-8 lg:mb-9"
                }`}
              />
            )}

            {isSubmitted ? (
              <div className="p-8 sm:p-10 rounded-[18px] bg-[#F8FAFD] border border-[#DCE4EF] text-center flex flex-col items-center justify-center animate-fadeIn">
                <div className="w-14 h-14 rounded-full bg-[#34A853]/15 text-[#34A853] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.4]" />
                </div>
                <h3
                  className="text-2xl font-bold text-[#082E63] mb-2"
                  style={{
                    fontFamily: "var(--font-archivo), 'Archivo', sans-serif",
                  }}
                >
                  Quote Request Received!
                </h3>
                <p className="text-[14.5px] text-[#082E63]/75 max-w-[420px] mb-6 leading-relaxed">
                  Thank you, <strong>{name || "Valued Customer"}</strong>. Our
                  Australian packaging engineering team will review your specs
                  and send you pricing with a free 3D digital mockup within 1
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="h-[42px] px-6 rounded-full bg-[#041F49] text-white text-[13px] font-bold hover:bg-[#F2B329] hover:text-[#041F49] transition-all"
                >
                  Submit Another Quote
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className={isHomepage ? "space-y-8 lg:space-y-4" : "space-y-8"}
              >
                {/* Anti-Bot Honeypot Security Field */}
                <HoneypotField
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />

                {formError && (
                  <div
                    role="alert"
                    className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700"
                  >
                    {formError}
                  </div>
                )}

                {/* ----------------------------------------------------
                    STEP 1: Your details
                   ---------------------------------------------------- */}
                <fieldset className={isHomepage ? "space-y-4 lg:space-y-2" : "space-y-4"}>
                  <div
                    className={`flex items-center gap-2.5 ${
                      isHomepage ? "mb-3.5 lg:mb-2" : "mb-3.5"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#041F49] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <legend className="text-[14.5px] font-bold text-[#082E63] tracking-tight">
                      Your details:
                    </legend>
                  </div>

                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      isHomepage ? "gap-3.5 sm:gap-4 lg:gap-2.5" : "gap-3.5 sm:gap-4"
                    }`}
                  >
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Name <span className="text-[#F2B329]">*</span>
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full h-[42px] ${isHomepage ? "lg:h-[38px]" : ""} px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label
                        htmlFor="quote-company"
                        className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Company
                      </label>
                      <input
                        id="quote-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className={`w-full h-[42px] ${isHomepage ? "lg:h-[38px]" : ""} px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Email <span className="text-[#F2B329]">*</span>
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full h-[42px] ${isHomepage ? "lg:h-[38px]" : ""} px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Phone <span className="text-[#F2B329]">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full h-[42px] ${isHomepage ? "lg:h-[38px]" : ""} px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>
                  </div>
                </fieldset>

                {/* ----------------------------------------------------
                    STEP 2: Your box
                   ---------------------------------------------------- */}
                <fieldset className={isHomepage ? "space-y-4 lg:space-y-2" : "space-y-4"}>
                  <div
                    className={`flex items-center gap-2 ${
                      isHomepage ? "mb-3 lg:mb-2" : "mb-3"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#041F49] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      2
                    </span>
                    <legend className="text-[14.5px] font-bold text-[#082E63] tracking-tight">
                      Your box:
                    </legend>
                  </div>

                  {/* Box Type & Quantity */}
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      isHomepage ? "gap-3.5 sm:gap-4 lg:gap-2.5" : "gap-3.5 sm:gap-4"
                    }`}
                  >
                    <div>
                      <label
                        htmlFor="quote-boxtype"
                        className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Box Type
                      </label>
                      <select
                        id="quote-boxtype"
                        value={boxType}
                        onChange={(e) => setBoxType(e.target.value)}
                        className={`w-full h-[42px] ${isHomepage ? "lg:h-[38px]" : ""} px-3 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      >
                        {styleOptions.map((style) => (
                          <option key={style} value={style}>
                            {style}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="quote-quantity"
                        className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Quantity
                      </label>
                      <input
                        id="quote-quantity"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="e.g. 50, 250 or 5,000"
                        className={`w-full h-[42px] ${isHomepage ? "lg:h-[38px]" : ""} px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all placeholder:text-gray-400`}
                      />
                    </div>
                  </div>

                  {/* Dimensions (L, W, H) & Unit Segmented Control */}
                  <div className="grid grid-cols-3 sm:grid-cols-12 gap-2.5 sm:gap-3 items-end">
                    <div className="col-span-1 sm:col-span-3">
                      <label
                        htmlFor="quote-length"
                        className="block text-[10px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Length
                      </label>
                      <input
                        id="quote-length"
                        type="number"
                        step="any"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        placeholder="L"
                        className={`w-full h-[40px] ${isHomepage ? "lg:h-[36px]" : ""} px-3 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13px] text-center focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>

                    <div className="col-span-1 sm:col-span-3">
                      <label
                        htmlFor="quote-width"
                        className="block text-[10px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Width
                      </label>
                      <input
                        id="quote-width"
                        type="number"
                        step="any"
                        value={width}
                        onChange={(e) => setWidth(e.target.value)}
                        placeholder="W"
                        className={`w-full h-[40px] ${isHomepage ? "lg:h-[36px]" : ""} px-3 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13px] text-center focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>

                    <div className="col-span-1 sm:col-span-3">
                      <label
                        htmlFor="quote-height"
                        className="block text-[10px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                      >
                        Height
                      </label>
                      <input
                        id="quote-height"
                        type="number"
                        step="any"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="H"
                        className={`w-full h-[40px] ${isHomepage ? "lg:h-[36px]" : ""} px-3 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13px] text-center focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all`}
                      />
                    </div>

                    {/* Unit Segmented Control (in / cm / mm) */}
                    <div className="col-span-3">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5">
                        Unit
                      </span>
                      <div
                        className={`flex ${
                          isHomepage ? "h-[40px] lg:h-[36px]" : "h-[40px]"
                        } rounded-[6px] border border-[#CBD5E1] overflow-hidden bg-[#F8FAFD]`}
                      >
                        {(["in", "cm", "mm"] as DimensionUnit[]).map((u) => {
                          const isActive = unit === u;
                          return (
                            <button
                              key={u}
                              type="button"
                              onClick={() => setUnit(u)}
                              className={`flex-1 text-[11.5px] font-bold transition-all duration-150 ${
                                isActive
                                  ? "bg-[#041F49] text-white"
                                  : "text-[#082E63]/75 hover:bg-white"
                              }`}
                            >
                              {u}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Printed Sides Segmented Pills */}
                  <div className={isHomepage ? "pt-2 lg:pt-1" : "pt-2"}>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#082E63] mb-2">
                      Printed Sides
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          "Outside",
                          "Inside",
                          "Inside & Outside",
                          "No Print",
                        ] as PrintedSides[]
                      ).map((side) => {
                        const isSelected = printedSides === side;
                        return (
                          <button
                            key={side}
                            type="button"
                            onClick={() => setPrintedSides(side)}
                            className={`inline-flex items-center gap-1.5 ${
                              isHomepage ? "h-[34px] lg:h-[30px]" : "h-[34px]"
                            } px-3.5 rounded-full text-[12px] font-semibold transition-all duration-150 select-none ${
                              isSelected
                                ? "bg-[#041F49] text-white border border-[#041F49] shadow-xs"
                                : "bg-white text-[#082E63]/85 border border-[#CBD5E1] hover:border-[#082E63]/40"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSelected ? "bg-[#F2B329]" : "border border-[#082E63]/40"
                              }`}
                            />
                            <span>{side}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Finishes (Optional Multi-Select Pills) */}
                  <div className={isHomepage ? "pt-2 lg:pt-1" : "pt-2"}>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#082E63] mb-2">
                      Finishes (Optional)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {finishOptions.map((finish) => {
                        const isSelected = selectedFinishes.includes(finish);
                        return (
                          <button
                            key={finish}
                            type="button"
                            onClick={() => toggleFinish(finish)}
                            className={`inline-flex items-center gap-1.5 ${
                              isHomepage ? "h-[34px] lg:h-[30px]" : "h-[34px]"
                            } px-3.5 rounded-full text-[12px] font-medium transition-all duration-150 select-none ${
                              isSelected
                                ? "bg-[#041F49] text-white border border-[#041F49] shadow-xs"
                                : "bg-white text-[#082E63]/85 border border-[#CBD5E1] hover:border-[#082E63]/40"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSelected ? "bg-[#F2B329]" : "border border-[#082E63]/40"
                              }`}
                            />
                            <span>{finish}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </fieldset>

                {/* ----------------------------------------------------
                    STEP 3: Artwork & notes
                   ---------------------------------------------------- */}
                <fieldset className={isHomepage ? "space-y-4 lg:space-y-2" : "space-y-4"}>
                  <div
                    className={`flex items-center gap-2 ${
                      isHomepage ? "mb-3 lg:mb-2" : "mb-3"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full bg-[#041F49] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                      3
                    </span>
                    <legend className="text-[14.5px] font-bold text-[#082E63] tracking-tight">
                      Artwork &amp; notes:
                    </legend>
                  </div>

                  {/* File Upload Box */}
                  <div
                    className={`relative border border-dashed border-[#CBD5E1] rounded-[8px] ${
                      isHomepage ? "p-5 sm:p-6 lg:p-3 xl:p-4" : "p-5 sm:p-6"
                    } bg-white hover:border-[#082E63] transition-all`}
                  >
                    <input
                      id="artwork-upload"
                      type="file"
                      accept=".pdf,.ai,.eps,.psd,.png,.jpg,.jpeg"
                      onChange={handleFileUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    <div className="flex items-center gap-3.5">
                      <div className="text-[#F2B329] flex items-center justify-center shrink-0">
                        {artworkFile ? (
                          <FileCheck className="w-5 h-5 text-[#34A853]" />
                        ) : (
                          <Upload className="w-5 h-5 stroke-[2.2]" />
                        )}
                      </div>
                      <div className="text-left">
                        <p className="text-[13.5px] font-bold text-[#082E63] leading-snug">
                          {artworkFile
                            ? artworkFile.name
                            : "Upload artwork"}
                        </p>
                        <p className="text-[12px] text-[#082E63]/70 font-normal mt-0.5">
                          PDF, AI, EPS, PSD, PNG or JPG. No artwork yet? Our
                          designers will help for free.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Message / Special Requirements */}
                  <div>
                    <label
                      htmlFor="quote-message"
                      className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="quote-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us what you're packing, your deadline and any special requirements."
                      className="w-full p-3 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all placeholder:text-gray-400"
                    />
                  </div>
                </fieldset>

                {/* ----------------------------------------------------
                    FORM ACTION FOOTER: Disclaimer & Submit Button
                   ---------------------------------------------------- */}
                <div
                  className={`${
                    isHomepage ? "pt-2 lg:pt-1" : "pt-2"
                  } flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}
                >
                  <div className="text-[11px] text-[#082E63]/65 font-medium leading-tight">
                    <p>
                      We reply within 2 Hours. No obligation, no spam.
                      <br />
                      Preview only; no details are sent.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto h-[46px] pl-6 pr-2 rounded-full flex items-center justify-between sm:justify-center gap-3 transition-all duration-200 active:scale-95 shadow-[0_12px_28px_rgba(242,179,41,0.5)] cursor-pointer disabled:opacity-70 hover:bg-[#e2a420]"
                    style={{
                      backgroundColor: "#F2B329",
                    }}
                  >
                    <span
                      className="text-[14px] font-bold text-[#041F49] tracking-wide"
                      style={{
                        fontFamily:
                          "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                      }}
                    >
                      {isSubmitting ? "Submitting..." : "Get My Free Quote"}
                    </span>
                    <div className="w-[32px] h-[32px] rounded-full bg-[#041F49] text-[#F2B329] flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteFormSection;

