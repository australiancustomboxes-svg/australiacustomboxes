"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Maximize2,
  Tag,
  Upload,
  X,
  ChevronLeft,
  ChevronRight,
  FileCheck,
} from "lucide-react";
import { ProductItem } from "@/config/productsData";
import type { ProductContentDoc } from "@/config/productContentData";
import { HoneypotField } from "@/components/security/HoneypotField";
import { generateFormToken, verifySubmission } from "@/lib/security/anti-bot";
import { sanitizePlainText } from "@/lib/security/sanitize";
import ProductTabsSection, {
  ProductSpecificationsSection,
  ProductTabsBar,
  ProductTabKey,
} from "./ProductTabsSection";
import ProductMaterialsOptionsSection from "./ProductMaterialsOptionsSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import ProductLongDescriptionSection from "./ProductLongDescriptionSection";
import { FaqSection } from "@/components/FaqSection";
import { BrandBuilderCtaSection } from "@/components/BrandBuilderCtaSection";
import { CustomerReviewsSection } from "@/components/CustomerReviewsSection";
import { describeArtwork, submitLead } from "@/lib/forms/web3forms";
import { THANK_YOU_PATH, newReferenceId, saveQuoteSummary } from "@/lib/forms/thankYou";

interface ProductDetailViewProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
  contentDoc?: ProductContentDoc;
}

const MATERIAL_OPTIONS = [
  "Corrugated Cardboard (E-Flute)",
  "Corrugated Cardboard (B-Flute)",
  "SBS Paperboard (350gsm)",
  "Natural Kraft Board",
  "Black Kraft Board",
  "Rigid Greyboard + Art Paper",
  "Greaseproof Food-Grade Board",
];

const QUANTITY_OPTIONS = [
  "1 – 49 units",
  "50 – 100 units",
  "100 – 250 units",
  "250 – 500 units",
  "500 – 1,000 units",
  "1,000+ units",
];

const PRINTED_SIDE_OPTIONS = [
  "Outside Only",
  "Inside Only",
  "Inside & Outside",
  "No Print (Plain)",
];

/**
 * Splits a product title into two balanced lines matching Figma:
 * Line 1 in regular/light Navy, Line 2 in italicized Gold.
 */
function splitProductTitle(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return [title, ""];
  const splitIdx = Math.ceil(words.length / 2);
  return [words.slice(0, splitIdx).join(" "), words.slice(splitIdx).join(" ")];
}

const TrustFeatureIcons = {
  minOrder: (
    <svg
      viewBox="0 0 24 24"
      className="w-[17px] h-[17px] text-[#986400] stroke-current fill-none shrink-0"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
      <path d="M10.8 10l1.4-1.2v6.4" />
    </svg>
  ),
  turnaround: (
    <svg
      viewBox="0 0 24 24"
      className="w-[17px] h-[17px] text-[#986400] stroke-current fill-none shrink-0"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 4.5h3.5" />
      <path d="M13.75 4.5V6.5" />
      <circle cx="13.75" cy="14" r="6" />
      <path d="M13.75 11v3l2.4-1.4" />
      <path d="M3.5 11h3.2" />
      <path d="M2.2 14h4" />
      <path d="M3.5 17h3.2" />
    </svg>
  ),
  design: (
    <svg
      viewBox="0 0 24 24"
      className="w-[17px] h-[17px] text-[#986400] stroke-current fill-none shrink-0"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.5 4.5l2 2-11 11-3.5 1 1-3.5 11-11z" />
      <path d="M15 7l2 2" />
    </svg>
  ),
  shipping: (
    <svg
      viewBox="0 0 24 24"
      className="w-[17px] h-[17px] text-[#986400] stroke-current fill-none shrink-0"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 6h12v9H2z" />
      <path d="M14 9h4l3 3v3h-7V9z" />
      <circle cx="6.5" cy="17.5" r="2" />
      <circle cx="17.5" cy="17.5" r="2" />
    </svg>
  ),
};

export default function ProductDetailView({
  product,
  relatedProducts,
  contentDoc,
}: ProductDetailViewProps) {
  const galleryImages =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mainImageZoom, setMainImageZoom] = useState({ active: false, origin: "50% 50%" });
  const [lightboxZoom, setLightboxZoom] = useState({ active: false, origin: "50% 50%" });

  const [activeTab, setActiveTab] = useState<ProductTabKey>("overview");

  // Quote Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [depth, setDepth] = useState("");
  const [unit, setUnit] = useState("");
  const [material, setMaterial] = useState("");
  const [quantityRange, setQuantityRange] = useState("");
  const [printedSide, setPrintedSide] = useState("");
  const [artworkFile, setArtworkFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const formSessionRef = useRef<{ token: string; timestamp: number } | null>(null);

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    formSessionRef.current = generateFormToken();
  }, []);

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxZoom((current) => ({ ...current, active: false }));
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, galleryImages.length]);

  const activeImage = galleryImages[selectedIndex] || product.image;
  const displayTitle = contentDoc?.h1 || product.title;
  const [titleLineOne, titleLineTwo] = splitProductTitle(displayTitle);

  const keyTakeCopy =
    contentDoc?.atAGlance ||
    `Built around your exact dimensions in ${product.material.toLowerCase()}, our ${displayTitle.toLowerCase()} combine sturdy protection with crisp full-colour branding.`;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArtworkFile(e.target.files[0]);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = sanitizePlainText(name);
    const cleanEmail = sanitizePlainText(email);
    const cleanPhone = sanitizePlainText(phone);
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
      setFormError(antiBot.reason || "Unable to verify submission. Please try again.");
      return;
    }

    setIsSubmitting(true);
    const dimensions = [length, width, depth].some((v) => v.trim())
      ? `${length || "?"} × ${width || "?"} × ${depth || "?"} ${unit}`.trim()
      : "";
    const referenceId = newReferenceId();
    const result = await submitLead({
      subject: `New quote request: ${displayTitle} (${referenceId})`,
      formName: "Product page quote form",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      fields: {
        "Reference": referenceId,
        "Product": displayTitle,
        "Dimensions (L × W × D)": dimensions,
        "Material": material,
        "Quantity": quantityRange,
        "Printed side": printedSide,
        "Artwork": describeArtwork(artworkFile),
        "Message": cleanMessage,
      },
    });
    setIsSubmitting(false);
    if (!result.ok) {
      setFormError(result.error ?? "Something went wrong. Please try again.");
      return;
    }
    saveQuoteSummary({
      name: cleanName,
      boxType: displayTitle,
      quantity: quantityRange,
      referenceId,
    });
    setIsSubmitted(true);
    router.push(THANK_YOU_PATH);
  };

  const inputBaseClass =
    "w-full h-[38px] px-3 rounded-[2px] border border-[#2B4368]/65 bg-white text-[12px] text-[#041F49] placeholder:text-[#B4BECB] focus:outline-none focus:border-[#041F49] focus:ring-1 focus:ring-[#041F49] transition-colors";
  const selectBaseClass =
    "w-full h-[38px] px-3 rounded-[2px] border border-[#2B4368]/65 bg-white text-[12px] appearance-none focus:outline-none focus:border-[#041F49] focus:ring-1 focus:ring-[#041F49] transition-colors cursor-pointer";
  const labelBaseClass =
    "block text-[9.5px] font-bold uppercase tracking-[0.04em] text-[#041F49] mb-1";

  return (
    <div
      className="w-full bg-white select-none"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      {/* ════════════════════════════════════════════════════════════════
          1. FIRST SECTION — FIGMA PRODUCT HERO & QUOTE BUILDER
         ════════════════════════════════════════════════════════════════ */}
      <section className="site-container pt-5 sm:pt-7 pb-12 sm:pb-16">
        {/* Top Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[11px] text-[#64748B] font-light mb-4 sm:mb-5 flex-wrap"
        >
          <Link href="/" className="hover:text-[#041F49] transition-colors">
            Home
          </Link>
          <span className="text-[#94A3B8]">/</span>
          <Link href={`/${product.categorySlug}`} className="hover:text-[#041F49] transition-colors">
            {product.categoryTitle}
          </Link>
          <span className="text-[#94A3B8]">/</span>
          <span className="text-[#041F49] font-semibold">
            {product.title.replace(/^Custom\s+/i, "")}
          </span>
        </nav>

        {/* Main Two-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 xl:gap-12 items-stretch">
          {/* ══════════════════════════════════════════════════════════════
              LEFT COLUMN: Vertical Thumbnails + Main Image + Key Take + 2x2 Grid
             ══════════════════════════════════════════════════════════════ */}
          {/* Below lg the two columns use display:contents so their blocks can be
              reordered: H1 > gallery > price/description > quote form > key take. */}
          <div className="contents lg:col-span-6 lg:flex lg:flex-col">
            {/* Gallery Row */}
            <div className="order-2 lg:order-none flex flex-col-reverse sm:flex-row gap-3 items-start">
              {/* Vertical Thumbnails Column (hover previews image in main showcase) */}
              <div className="flex sm:flex-col gap-2.5 w-full sm:w-[70px] shrink-0 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0">
                {galleryImages.slice(0, 4).map((img, idx) => {
                  const isActive = selectedIndex === idx;
                  return (
                    <button
                      key={`${img}-${idx}`}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`View ${product.title} image ${idx + 1}`}
                      className={`relative w-[64px] h-[64px] sm:w-[70px] sm:h-[70px] shrink-0 rounded-[8px] bg-[#F4F2EE] overflow-hidden transition-all cursor-pointer ${isActive
                          ? "border-[1.5px] border-[#F2B329] shadow-sm"
                          : "border border-[#E2E8F0] hover:border-[#F2B329]/70 opacity-85 hover:opacity-100"
                        }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} thumbnail ${idx + 1}`}
                        fill
                        sizes="72px"
                        className="object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Main Square Image (clean click-to-open lightbox, top-left ACB logo clear) */}
              <div
                onClick={() => {
                  setMainImageZoom((current) => ({ ...current, active: false }));
                  setLightboxOpen(true);
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === "touch") return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
                  const y = ((event.clientY - bounds.top) / bounds.height) * 100;
                  setMainImageZoom({ active: true, origin: `${x}% ${y}%` });
                }}
                onPointerLeave={() => setMainImageZoom((current) => ({ ...current, active: false }))}
                className={`relative flex-1 w-full aspect-square rounded-[10px] bg-[#F4F2EE] overflow-hidden group shadow-[0_4px_20px_rgba(4,31,73,0.04)] ${
                  mainImageZoom.active ? "cursor-move" : "cursor-zoom-in"
                }`}
              >
                {/* Top-Right Badges: FREE SHIPPING + LOW MOQ */}
                <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 flex items-center gap-2 pointer-events-none">
                  <span className="bg-[#041F49] text-white text-[10px] sm:text-[10.5px] font-bold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-[2px] shadow-sm">
                    FREE SHIPPING
                  </span>
                  <span className="bg-[#F2B329] text-[#041F49] text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-[2px] shadow-sm">
                    LOW MOQ
                  </span>
                </div>

                {/* Clean Full Product Showcase Photo */}
                <Image
                  src={activeImage}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-center transition-transform duration-150"
                  style={{
                    transform: mainImageZoom.active ? "scale(2)" : "scale(1)",
                    transformOrigin: mainImageZoom.origin,
                  }}
                />

                {/* Bottom-Right Expand Fullscreen Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMainImageZoom((current) => ({ ...current, active: false }));
                    setLightboxOpen(true);
                  }}
                  aria-label="Expand product image"
                  className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full bg-white hover:bg-[#F8FAFC] text-[#041F49] shadow-md flex items-center justify-center transition-transform group-hover:scale-105 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5 stroke-[2]" />
                </button>
              </div>
            </div>

            {/* Aligned under Main Image on sm+ (70px thumbs + 12px gap = 82px offset) */}
            <div className="order-5 lg:order-none sm:pl-[82px] flex flex-col">
              {/* Dark Navy KEY TAKE Card */}
              <div className="mt-3.5 rounded-[10px] bg-[#041F49] text-white px-5 py-5 sm:px-6 sm:py-5">
                <div className="text-[9.5px] font-bold uppercase tracking-[2.4px] text-[#F2B329] mb-2">
                  KEY TAKE
                </div>
                <p
                  className="text-[12.5px] sm:text-[13px] text-white/90 leading-[1.62]"
                  style={{ fontWeight: 300 }}
                >
                  {keyTakeCopy}
                </p>
              </div>

              {/* 2x2 Trust Guarantees Grid */}
              <div className="mt-3 grid grid-cols-2 rounded-[8px] overflow-hidden border border-[#E2E8F0]">
                <div className="border-b border-r border-[#E2E8F0] py-3 px-2.5 sm:px-3.5 flex items-center gap-2.5 bg-white">
                  {TrustFeatureIcons.minOrder}
                  <span className="text-[11.5px] sm:text-[12px] font-medium text-[#041F49]">
                    Low minimum order
                  </span>
                </div>
                <div className="border-b border-[#E2E8F0] py-3 px-2.5 sm:px-3.5 flex items-center gap-2.5 bg-white">
                  {TrustFeatureIcons.turnaround}
                  <span className="text-[11.5px] sm:text-[12px] font-medium text-[#041F49]">
                    {product.leadTime}
                  </span>
                </div>
                <div className="border-r border-[#E2E8F0] py-3 px-2.5 sm:px-3.5 flex items-center gap-2.5 bg-white">
                  {TrustFeatureIcons.design}
                  <span className="text-[11.5px] sm:text-[12px] font-medium text-[#041F49]">
                    Free design &amp; digital proof
                  </span>
                </div>
                <div className="py-3 px-2.5 sm:px-3.5 flex items-center gap-2.5 bg-white">
                  {TrustFeatureIcons.shipping}
                  <span className="text-[11.5px] sm:text-[12px] font-medium text-[#041F49]">
                    Free shipping
                  </span>
                </div>
              </div>

              <div
                aria-label="Customer reviews on Google and Trustpilot"
                className="mt-3 flex items-center justify-center gap-4"
              >
                <Image
                  src="/images/reviews/google-reviews.png"
                  alt="Google Reviews"
                  width={3840}
                  height={2160}
                  className="h-[46px] w-[82px] object-contain"
                />
                <Image
                  src="/images/reviews/trustpilot-reviews.png"
                  alt="Trustpilot reviews"
                  width={1361}
                  height={633}
                  className="h-[36px] w-[76px] object-contain"
                />
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════
              RIGHT COLUMN: Two-Tone H1, Rating, Price Pill, Desc, Quote Form
             ══════════════════════════════════════════════════════════════ */}
          <div className="contents lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
            <div className="contents lg:block">
              {/* Two-Tone Split H1 (Light 300 Navy + Italic Light 300 Gold) */}
              <h1
                className="order-1 lg:order-none text-[22px] sm:text-[40px] xl:text-[46px] tracking-[-0.025em] leading-[1.06] mb-2"
                style={{ fontWeight: 300 }}
              >
                <span className="block text-[#041F49]">{titleLineOne}</span>
                {titleLineTwo && (
                  <span className="block text-[#F2B329] italic">{titleLineTwo}</span>
                )}
              </h1>

              <div className="order-3 lg:order-none">
              {/* Rating Stars + Read Reviews */}
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 text-xs">
                <div
                  className="flex items-center gap-0.5 text-[#F2B329] text-[9px] sm:text-[12px] leading-none"
                  aria-label={`Rated ${product.rating} out of 5`}
                >
                  {"★★★★★"}
                </div>
                <span className="font-bold text-[#041F49] text-[9px] sm:text-[11.5px]">
                  {product.rating.toFixed(1)}
                </span>
                <a
                  href="#reviews"
                  onClick={() => setActiveTab("reviews")}
                  className="text-[9px] sm:text-[11.5px] font-bold text-[#041F49] border-b border-[#041F49]/25 hover:text-[#986400] hover:border-[#986400] transition-colors pb-[1px]"
                >
                  Read reviews
                </a>
              </div>

              {/* Cream Pill: Instock | Starting From Price */}
              <div className="inline-flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-[10px] bg-[#FEF9EC] border border-[#E6C25A] mb-2.5 sm:mb-3.5">
                <Tag className="w-4 h-4 sm:w-[20px] sm:h-[20px] text-[#B5882D] stroke-[1.7] shrink-0" />
                <span className="text-[13px] sm:text-[18px] font-bold text-[#041F49] tracking-tight leading-none">
                  Instock
                </span>
                <span className="h-4 sm:h-5 w-[1px] bg-[#041F49]/35" aria-hidden="true" />
                <div className="leading-none">
                  <span className="block text-[7px] sm:text-[8.5px] font-bold text-[#041F49]/80 mb-0.5">
                    Starting From
                  </span>
                  <span className="text-[13px] sm:text-[18.5px] font-extrabold text-[#041F49] leading-none">
                    {contentDoc?.startingPrice || product.startingPrice}
                  </span>
                </div>
              </div>

              {/* Description + Expandable Read More> */}
              <div
                className="text-[9px] sm:text-[13px] text-[#5B6E8A] leading-[1.5] sm:leading-[1.58] mb-2.5 sm:mb-3.5"
                style={{ fontWeight: 300 }}
              >
                <p>
                  {contentDoc?.shortDescription || product.description}{" "}
                  <a
                    href="#description"
                    onClick={() => setActiveTab("description")}
                    className="inline font-bold text-[#041F49] border-b border-[#041F49]/25 hover:text-[#986400] hover:border-[#986400] transition-colors cursor-pointer"
                  >
                    Read More&gt;
                  </a>
                </p>
              </div>

              {/* Crisp Navy Divider Line */}
              <div className="w-full h-[1.5px] bg-[#041F49] mb-2.5 sm:mb-3.5" />
              </div>
            </div>

            {/* Floating Quote Form Card */}
            <div className="order-4 lg:order-none">
              <div id="pdp-quote-form" className="bg-white rounded-none p-0 border-0 shadow-none sm:rounded-[12px] sm:p-5 sm:border sm:border-[#E2E8F0]/80 sm:shadow-[0_8px_32px_rgba(4,31,73,0.06)] scroll-mt-24">
                <div className="text-center mb-2 sm:mb-3.5">
                  <h2 className="text-[12px] sm:text-[17px] font-bold text-[#041F49]">
                    Fill Out The Quote Form
                  </h2>
                  <p className="text-[8px] sm:text-[10.5px] text-[#64748B] font-light mt-0.5">
                    Takes about a minute
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="py-8 px-4 text-center bg-[#F8FAFD] rounded-lg border border-[#DCE4EF]">
                    <div className="w-12 h-12 rounded-full bg-[#4CAF50]/15 text-[#4CAF50] flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-[17px] font-bold text-[#041F49] mb-1.5">
                      Quote Request Received!
                    </h3>
                    <p className="text-[12.5px] text-[#556987] max-w-md mx-auto mb-5 leading-relaxed">
                      Thank you, <strong className="text-[#041F49]">{name}</strong>. Our Melbourne packaging specialists will prepare pricing and a free 3D mockup for{" "}
                      <strong className="text-[#041F49]">{product.title}</strong> within 2 working hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        formSessionRef.current = generateFormToken();
                      }}
                      className="h-10 px-5 rounded-full bg-[#041F49] hover:bg-[#082E63] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Submit Another Quote
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-2.5">
                    <HoneypotField
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />

                    {/* Row 1: NAME *, EMAIL *, PHONE * */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label htmlFor="pdp-name" className={labelBaseClass}>
                          NAME<span className="text-[#041F49]">*</span>
                        </label>
                        <input
                          id="pdp-name"
                          type="text"
                          required
                          placeholder="Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="pdp-email" className={labelBaseClass}>
                          EMAIL<span className="text-[#041F49]">*</span>
                        </label>
                        <input
                          id="pdp-email"
                          type="email"
                          required
                          placeholder="Email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="pdp-phone" className={labelBaseClass}>
                          PHONE<span className="text-[#041F49]">*</span>
                        </label>
                        <input
                          id="pdp-phone"
                          type="tel"
                          required
                          placeholder="Phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                    </div>

                    {/* Row 2: LENGTH, WIDTH, DEPTH, UNIT */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div>
                        <label htmlFor="pdp-length" className={labelBaseClass}>
                          LENGTH
                        </label>
                        <input
                          id="pdp-length"
                          type="number"
                          min="1"
                          step="any"
                          placeholder="Length"
                          value={length}
                          onChange={(e) => setLength(e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="pdp-width" className={labelBaseClass}>
                          WIDTH
                        </label>
                        <input
                          id="pdp-width"
                          type="number"
                          min="1"
                          step="any"
                          placeholder="Width"
                          value={width}
                          onChange={(e) => setWidth(e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="pdp-depth" className={labelBaseClass}>
                          DEPTH
                        </label>
                        <input
                          id="pdp-depth"
                          type="number"
                          min="1"
                          step="any"
                          placeholder="Depth"
                          value={depth}
                          onChange={(e) => setDepth(e.target.value)}
                          className={inputBaseClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="pdp-unit" className={labelBaseClass}>
                          UNIT
                        </label>
                        <select
                          id="pdp-unit"
                          value={unit}
                          onChange={(e) => setUnit(e.target.value)}
                          className={`${selectBaseClass} ${!unit ? "text-[#B4BECB]" : "text-[#041F49]"}`}
                        >
                          <option value="">Unit</option>
                          <option value="mm" className="text-[#041F49]">mm</option>
                          <option value="cm" className="text-[#041F49]">cm</option>
                          <option value="in" className="text-[#041F49]">in</option>
                        </select>
                      </div>
                    </div>

                    {/* Row 3: MATERIALS, QUANTITY RANGE, PRINTED SIDE */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label htmlFor="pdp-materials" className={labelBaseClass}>
                          MATERIALS
                        </label>
                        <select
                          id="pdp-materials"
                          value={material}
                          onChange={(e) => setMaterial(e.target.value)}
                          className={`${selectBaseClass} ${!material ? "text-[#B4BECB]" : "text-[#041F49]"}`}
                        >
                          <option value="">Materials</option>
                          {MATERIAL_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="text-[#041F49]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="pdp-quantity" className={labelBaseClass}>
                          QUANTITY RANGE
                        </label>
                        <select
                          id="pdp-quantity"
                          value={quantityRange}
                          onChange={(e) => setQuantityRange(e.target.value)}
                          className={`${selectBaseClass} ${!quantityRange ? "text-[#B4BECB]" : "text-[#041F49]"}`}
                        >
                          <option value="">Quantity Range</option>
                          {QUANTITY_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="text-[#041F49]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="pdp-printed-side" className={labelBaseClass}>
                          PRINTED SIDE
                        </label>
                        <select
                          id="pdp-printed-side"
                          value={printedSide}
                          onChange={(e) => setPrintedSide(e.target.value)}
                          className={`${selectBaseClass} ${!printedSide ? "text-[#B4BECB]" : "text-[#041F49]"}`}
                        >
                          <option value="">Printed Side</option>
                          {PRINTED_SIDE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="text-[#041F49]">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Row 4: UPLOAD ARTWORK */}
                    <div>
                      <label htmlFor="pdp-artwork" className={labelBaseClass}>
                        UPLOAD ARTWORK
                      </label>
                      <div className="relative h-[38px] rounded-[2px] border border-[#2B4368]/65 bg-white px-3 flex items-center justify-between hover:border-[#041F49] transition-colors">
                        <input
                          id="pdp-artwork"
                          type="file"
                          accept=".pdf,.ai,.eps,.psd,.png,.jpg,.jpeg"
                          onChange={handleFileChange}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <span
                          className={`text-[12px] truncate pr-3 ${artworkFile ? "text-[#041F49] font-medium" : "text-[#B4BECB]"
                            }`}
                        >
                          {artworkFile ? artworkFile.name : "Upload Artwork"}
                        </span>
                        {artworkFile ? (
                          <FileCheck className="w-4 h-4 text-[#4CAF50] shrink-0" />
                        ) : (
                          <Upload className="w-4 h-4 text-[#D9A126] stroke-[2] shrink-0" />
                        )}
                      </div>
                    </div>

                    {/* Row 5: MESSAGE */}
                    <div>
                      <label htmlFor="pdp-message" className={labelBaseClass}>
                        MESSAGE
                      </label>
                      <textarea
                        id="pdp-message"
                        rows={3}
                        placeholder="Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full h-[70px] p-2.5 px-3 rounded-[4px] border border-[#2B4368]/65 bg-white text-[12px] text-[#041F49] placeholder:text-[#B4BECB] focus:outline-none focus:border-[#041F49] focus:ring-1 focus:ring-[#041F49] transition-colors resize-none"
                      />
                    </div>

                    {formError && (
                      <p className="text-[11.5px] text-[#FF3D00] font-medium" role="alert">
                        {formError}
                      </p>
                    )}

                    {/* Row 6: Action Buttons */}
                    <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 h-[44px] pl-6 pr-1.5 rounded-full bg-[#F2B329] hover:bg-[#e3a51f] text-[#041F49] font-bold text-[12.5px] flex items-center justify-between shadow-[0_10px_24px_-4px_rgba(242,179,41,0.5)] transition-all active:scale-98 cursor-pointer disabled:opacity-70 group"
                      >
                        <span>{isSubmitting ? "Submitting..." : "Get My Quote"}</span>
                        <span className="w-8.5 h-8.5 rounded-full bg-[#041F49] text-[#F2B329] flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="w-4 h-4 stroke-[2.3]" />
                        </span>
                      </button>

                      <Link
                        href="/free-samples"
                        className="flex-1 h-[44px] px-6 rounded-full bg-[#ECEFF4] hover:bg-[#E2E6ED] border border-[#041F49] text-[#041F49] font-bold text-[12.5px] flex items-center justify-center transition-colors active:scale-98"
                      >
                        Order a Sample
                      </Link>
                    </div>
                  </form>
                )}
              </div>

              {/* Bottom Help Note */}
              <p className="text-center text-[10.5px] sm:text-[11px] text-[#64748B] font-light mt-2.5">
                Questions?{" "}
                <Link
                  href="/contact-us"
                  className="font-bold text-[#041F49] hover:text-[#986400] transition-colors"
                >
                  Contact our team
                </Link>{" "}
                for help with your packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          2. FIGMA SWITCHABLE TABS & DARK NAVY SPEC SHEET SECTION
         ════════════════════════════════════════════════════════════════ */}
      {/* The tabs bar stays pinned (sticky) for every section it links to. */}
      <div>
      <ProductTabsBar activeTab={activeTab} onTabChange={setActiveTab} />

      <ProductTabsSection product={product} contentDoc={contentDoc} />

      <ProductSpecificationsSection product={product} contentDoc={contentDoc} />

      {/* ════════════════════════════════════════════════════════════════
          4. FIGMA LONG-FORM PRODUCT DESCRIPTION SECTION
         ════════════════════════════════════════════════════════════════ */}
      <ProductLongDescriptionSection product={product} contentDoc={contentDoc} />

      {/* ════════════════════════════════════════════════════════════════
          5. FIGMA MATERIALS & CUSTOMIZATION OPTIONS SECTION
         ════════════════════════════════════════════════════════════════ */}
      <ProductMaterialsOptionsSection product={product} />

      <CustomerReviewsSection compact />

      {/* ════════════════════════════════════════════════════════════════
          6. FIGMA HOW IT WORKS SECTION (From idea to doorstep in five simple steps)
         ════════════════════════════════════════════════════════════════ */}
      <HowItWorksSection compact />

      {/* ════════════════════════════════════════════════════════════════
          7. FIGMA FAQ SECTION ("Questions, answered.")
         ════════════════════════════════════════════════════════════════ */}
      <FaqSection compact customFaqs={contentDoc?.faqs} />
      </div>

      {/* ════════════════════════════════════════════════════════════════
          8. FIGMA RELATED PRODUCTS IN THIS CATEGORY ("More ...")
         ════════════════════════════════════════════════════════════════ */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-products-heading"
          className="w-full bg-white py-8 sm:py-10 lg:py-12 border-t border-gray-100"
        >
          <div className="site-container">
            {/* Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-7">
              <div>
                <div className="flex items-center gap-2 mb-2.5">
                  <span className="w-1.5 h-1.5 bg-[#F2B329] rotate-45 shrink-0" aria-hidden="true" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[2.6px] text-[#041F49]/75">
                    RELATED PRODUCTS
                  </span>
                </div>

                <h2
                  id="related-products-heading"
                  className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.08] tracking-[-0.02em]"
                  style={{ fontWeight: 300 }}
                >
                  <span className="text-[#041F49]">More </span>
                  <span className="text-[#F2B329] italic">
                    {product.categoryTitle.toLowerCase()}.
                  </span>
                </h2>
              </div>

              <Link
                href={`/${product.categorySlug}`}
                className="w-fit inline-flex items-center gap-2 bg-[#041F49] hover:bg-[#082E63] text-white text-[12px] font-semibold px-5 py-2.5 rounded-[4px] transition-colors shrink-0 group"
              >
                <span>View all {product.categoryTitle.toLowerCase()}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* 4-Column Square Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedProducts.slice(0, 4).map((item) => (
                <Link
                  key={item.id}
                  href={`/product/${item.slug}`}
                  className="group relative w-full aspect-square rounded-[12px] overflow-hidden bg-[#F4F2EE] block shadow-sm hover:shadow-md transition-shadow"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Subtle Bottom-Only Gradient Overlay + Gold Micro Tag & White Title */}
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(4, 31, 73, 0.68) 0%, rgba(4, 31, 73, 0.16) 24%, transparent 42%)",
                    }}
                  >
                    <span className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-[1.6px] text-[#F2B329] mb-1 line-clamp-1">
                      {item.tags.slice(0, 2).join(" · ")}
                    </span>
                    <h3 className="text-[14.5px] sm:text-[15.5px] font-medium text-white leading-snug line-clamp-1 group-hover:text-[#F2B329] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ════════════════════════════════════════════════════════════════
          10. FIGMA BRAND BUILDER CTA SECTION ("Let's build packaging that builds your brand.")
         ════════════════════════════════════════════════════════════════ */}
      <BrandBuilderCtaSection compact />

      {/* ════════════════════════════════════════════════════════════════
          4. FULLSCREEN IMAGE LIGHTBOX MODAL
         ════════════════════════════════════════════════════════════════ */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.title} image preview`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#041F49]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#041F49] flex items-center justify-center shadow-lg hover:bg-[#F2B329] transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
                }}
                aria-label="Previous image"
                className="absolute left-4 sm:left-8 w-10 h-10 rounded-full bg-white/90 text-[#041F49] flex items-center justify-center shadow-lg hover:bg-[#F2B329] transition-colors cursor-pointer z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex((prev) => (prev + 1) % galleryImages.length);
                }}
                aria-label="Next image"
                className="absolute right-4 sm:right-8 w-10 h-10 rounded-full bg-white/90 text-[#041F49] flex items-center justify-center shadow-lg hover:bg-[#F2B329] transition-colors cursor-pointer z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            onPointerMove={(event) => {
              if (event.pointerType === "touch") return;
              const bounds = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - bounds.left) / bounds.width) * 100;
              const y = ((event.clientY - bounds.top) / bounds.height) * 100;
              setLightboxZoom({ active: true, origin: `${x}% ${y}%` });
            }}
            onPointerLeave={() => setLightboxZoom((current) => ({ ...current, active: false }))}
            className={`relative w-full max-w-[680px] aspect-square bg-[#F4F2EE] rounded-xl overflow-hidden shadow-2xl ${
              lightboxZoom.active ? "cursor-move" : "cursor-zoom-in"
            }`}
          >
            <Image
              src={activeImage}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 95vw, 680px"
              className="object-contain transition-transform duration-150"
              style={{
                transform: lightboxZoom.active ? "scale(2)" : "scale(1)",
                transformOrigin: lightboxZoom.origin,
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
