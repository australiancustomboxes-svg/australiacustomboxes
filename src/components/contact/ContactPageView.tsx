"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
} from "lucide-react";
import { HoneypotField } from "@/components/security/HoneypotField";
import { generateFormToken, verifySubmission } from "@/lib/security/anti-bot";
import { sanitizePlainText } from "@/lib/security/sanitize";
import { siteConfig } from "@/config/site";
import { submitLead } from "@/lib/forms/web3forms";

const CONTACT_STEPS = [
  {
    num: "01",
    text: "Contact our Melbourne packaging team Monday to Friday, 9am to 5pm (AEST/AEDT).",
  },
  {
    num: "02",
    text: "Quote requests and messages receive a reply within 2 working hours.",
  },
  {
    num: "03",
    text: "Every custom order ships free to your door anywhere in Australia (no pickup).",
  },
] as const;

const EMAIL_QUOTE_CHECKLIST = [
  "What you're packing, and its size in millimetres (length, width, height)",
  "The weight of the packed product",
  "How many you need (from 50)",
  "The box style, if you know it, or a photo of something similar",
  "Your logo or artwork, if it's ready",
  "When you need it — production takes 6 to 8 business days after proof approval",
] as const;

export default function ContactPageView() {
  const router = useRouter();
  const formSessionRef = useRef<{ token: string; timestamp: number } | null>(
    null
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    formSessionRef.current = generateFormToken();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = sanitizePlainText(name);
    const cleanPhone = sanitizePlainText(phone);
    const cleanEmail = sanitizePlainText(email);
    const cleanMessage = sanitizePlainText(message);

    if (!cleanName || !cleanPhone || !cleanEmail) {
      setFormError("Please fill in your name, phone number, and email.");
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

    const result = await submitLead({
      subject: "New enquiry from the Contact page",
      formName: "Contact page",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      fields: { "Message": cleanMessage },
    });
    if (!result.ok) {
      setIsSubmitting(false);
      setFormError(result.error ?? "Something went wrong. Please try again.");
      return;
    }

    const referenceId = `ACB-${Math.floor(100000 + Math.random() * 900000)}`;
    try {
      sessionStorage.setItem(
        "acb_last_quote",
        JSON.stringify({
          name: cleanName,
          boxType: "Packaging Enquiry",
          referenceId,
        })
      );
    } catch {
      // Ignore storage errors if disabled
    }

    setIsSubmitting(false);
    router.push("/thank-you/");
  };

  return (
    <div className="w-full bg-white">
      {/* ════════════════════════════════════════════════════════════════
          1. SPLIT NAVY & FLOATING CONTACT FORM SECTION (UI PRESERVED)
         ════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="contact-us-heading"
        className="w-full bg-white pb-10 sm:pb-14 lg:py-16 relative z-20 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 left-0 w-[56%] xl:w-[54%] h-[82%] bg-[#041F49] pointer-events-none"
        />

        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
            {/* Left Column: At a Glance & Direct Channels */}
            <div className="lg:col-span-5 flex flex-col bg-[#041F49] lg:bg-transparent -mx-6 px-6 py-10 sm:-mx-8 sm:px-8 sm:py-12 md:-mx-11 md:px-11 lg:mx-0 lg:px-0 lg:py-6">
              <div className="flex items-center gap-2 mb-3.5">
                <div
                  className="w-[6px] h-[6px] bg-[#F2B329] rotate-45 shrink-0"
                  aria-hidden="true"
                />
                <span
                  className="text-[11px] font-bold uppercase tracking-[2.6px] text-white/80"
                  style={{
                    fontFamily:
                      "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                  }}
                >
                  AT A GLANCE
                </span>
              </div>

              <h1
                id="contact-us-heading"
                className="text-[38px] sm:text-[46px] lg:text-[50px] xl:text-[54px] font-normal text-white tracking-[-0.02em] leading-[1.08] mb-5"
                style={{
                  fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                }}
              >
                Contact Us
              </h1>

              <p
                className="text-[14px] sm:text-[15px] lg:text-[15.5px] text-white/80 leading-[1.62] font-normal mb-8 sm:mb-9 max-w-[430px]"
                style={{
                  fontFamily: "var(--font-figtree), 'Figtree', sans-serif",
                }}
              >
                Contact Australian Custom Boxes by phone, email or WhatsApp,
                Monday to Friday, 9am to 5pm Melbourne time. Quote requests get
                a reply within 2 working hours, and every order ships free
                Australia-wide.
              </p>

              {/* Numbered Steps 01 - 03 */}
              <div className="space-y-6 sm:space-y-7 mb-8 sm:mb-9 max-w-[420px]">
                {CONTACT_STEPS.map((item) => (
                  <div key={item.num}>
                    <span
                      className="block text-[#F2B329] text-[13px] sm:text-[14px] font-bold tracking-wide mb-1"
                      style={{
                        fontFamily:
                          "var(--font-figtree), 'Figtree', sans-serif",
                      }}
                    >
                      {item.num}
                    </span>
                    <p className="text-[13.5px] sm:text-[14px] text-white/85 leading-[1.5] font-normal">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Direct Contact Rows */}
              <div className="space-y-3.5 text-white text-[13.5px] font-medium">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-[#F2B329] transition-colors font-semibold"
                >
                  <Phone className="w-4 h-4 text-white/85 stroke-[2]" />
                  <span>{siteConfig.contact.phone}</span>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 hover:text-[#F2B329] transition-colors font-semibold"
                >
                  <Mail className="w-4 h-4 text-white/85 stroke-[2]" />
                  <span>{siteConfig.contact.email}</span>
                </a>

                <div className="flex items-center gap-2.5 text-white/75 font-normal">
                  <MapPin className="w-4 h-4 text-white/85 stroke-[2]" />
                  <span>{siteConfig.contact.address.replace(/, Australia$/, "")} · Monday–Friday, 9am–5pm AEST/AEDT</span>
                </div>
              </div>
            </div>

            {/* Right Column: Floating White Contact Form Card */}
            <div className="lg:col-span-7 w-full bg-white rounded-[8px] sm:rounded-[10px] border border-[#E5EBF5] border-t-[3px] border-t-[#F2B329] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-15px_rgba(4,31,73,0.18)] lg:mt-4">
              <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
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

                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                  >
                    Name <span className="text-[#F2B329]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-[44px] px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                  >
                    Phone <span className="text-[#F2B329]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+61 400 000 000"
                    className="w-full h-[44px] px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                  >
                    Email <span className="text-[#F2B329]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com.au"
                    className="w-full h-[44px] px-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10.5px] font-bold uppercase tracking-wider text-[#082E63] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you're packing, your size in mm, quantity (from 50) and when you need it."
                    className="w-full p-3.5 rounded-[6px] border border-[#CBD5E1] bg-white text-[#082E63] text-[13.5px] focus:outline-none focus:ring-1 focus:ring-[#082E63] focus:border-[#082E63] transition-all placeholder:text-gray-400"
                  />
                </div>

                {/* Form Action Footer */}
                <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-[11px] text-[#082E63]/65 font-medium leading-tight">
                    <p>We reply to messages within 2 working hours during business hours.</p>
                    <p className="text-[#082E63]/50 text-[10px] mt-0.5">
                      Monday to Friday, 9am to 5pm Melbourne time. No spam.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto h-[46px] pl-6 pr-2 rounded-full flex items-center justify-between sm:justify-center gap-3 transition-all duration-200 active:scale-95 shadow-[0_12px_28px_rgba(242,179,41,0.5)] cursor-pointer disabled:opacity-70 bg-[#F2B329] hover:bg-[#e2a420]"
                  >
                    <span
                      className="text-[14px] font-bold text-[#041F49] tracking-wide"
                      style={{
                        fontFamily:
                          "var(--font-libre-franklin), 'Libre Franklin', sans-serif",
                      }}
                    >
                      {isSubmitting ? "Submitting..." : "Send Message"}
                    </span>
                    <div className="w-[32px] h-[32px] rounded-full bg-[#041F49] text-[#F2B329] flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                    </div>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          2. CONTACT GUIDE & CHANNELS (FROM CONTACT US WORD DOC)
         ════════════════════════════════════════════════════════════════ */}
      <section
        aria-labelledby="talk-team-heading"
        className="w-full bg-white pb-12 sm:pb-16"
      >
        <div className="site-container space-y-6 sm:space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Talk to Our Packaging Team + Channels Table */}
            <div className="lg:col-span-6 rounded-2xl border border-[#F0E7DB] bg-[#FAF6F0] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2
                  id="talk-team-heading"
                  className="text-2xl sm:text-[26px] font-extrabold text-[#041F49] tracking-tight"
                >
                  Talk to Our Packaging Team
                </h2>
                <p className="mt-2 text-[14px] sm:text-[15px] text-[#475569] leading-relaxed">
                  Questions about sizes, materials, artwork or an order
                  you&apos;ve already placed? Reach us the way that suits you.
                </p>

                <div className="mt-5 overflow-hidden rounded-xl border border-[#E6DAC8] bg-white">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#041F49] text-white">
                        <th className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider w-[34%]">
                          How to reach us
                        </th>
                        <th className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider">
                          Details
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE7DA] text-[13px] sm:text-[13.5px]">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-[#041F49]">
                          Phone
                        </td>
                        <td className="px-4 py-3 text-[#334155]">
                          <a
                            href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                            className="font-medium text-[#041F49] hover:text-[#B88B32] transition-colors"
                          >
                            {siteConfig.contact.phone}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-[#041F49]">
                          Email
                        </td>
                        <td className="px-4 py-3 text-[#334155]">
                          <a
                            href={`mailto:${siteConfig.contact.email}`}
                            className="font-medium text-[#041F49] hover:text-[#B88B32] transition-colors break-all sm:break-normal"
                          >
                            {siteConfig.contact.email}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-[#041F49]">
                          Location
                        </td>
                        <td className="px-4 py-3 text-[#334155]">
                          <a
                            href={siteConfig.contact.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#B88B32] transition-colors"
                          >
                            {siteConfig.contact.address}
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-[#041F49]">
                          Hours
                        </td>
                        <td className="px-4 py-3 text-[#334155]">
                          Monday to Friday, 9am to 5pm (AEST/AEDT)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="mt-4 text-[13px] font-medium text-[#041F49]">
                We don&apos;t offer pickup. Every order ships free to your door,
                anywhere in Australia.
              </p>
            </div>

            {/* Want a Price? + Already Placed an Order? */}
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="rounded-2xl border border-[#DCE4EF] bg-[#F8FAFD] p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#041F49] tracking-tight">
                  Want a Price? Use the Quote Form
                </h2>
                <p className="mt-2 text-[13.5px] sm:text-[14.5px] text-[#475569] leading-relaxed">
                  The fastest way to a price is our quote form. It asks for the
                  details we need to recommend the right box the first time, so
                  there&apos;s less back and forth. If you&apos;d rather email,
                  include:
                </p>
                <ul className="mt-4 space-y-2 text-[13px] sm:text-[13.5px] text-[#334155]">
                  {EMAIL_QUOTE_CHECKLIST.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#B88B32] stroke-[2.5] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <Link
                    href="/get-a-quote"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#F2B329] hover:bg-[#e3a51f] px-5 py-2.5 text-[13px] font-bold text-[#041F49] shadow-xs transition-all"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Already Placed an Order? */}
              <div className="rounded-2xl border border-[#DCE4EF] bg-white p-6 sm:p-7 shadow-[0_8px_24px_-12px_rgba(4,31,73,0.08)]">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#041F49] text-[#F2B329] flex items-center justify-center shrink-0">
                    <PackageCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-[17px] sm:text-[18px] font-bold text-[#041F49]">
                      Already Placed an Order?
                    </h2>
                    <p className="mt-1.5 text-[13.5px] text-[#475569] leading-relaxed">
                      Reply to your order or proof email so your message stays
                      with your job, or call us with your order number. If
                      something arrived damaged in transit, please send photos
                      within 48 hours of delivery. For a print defect, let us
                      know within 14 days. Our{" "}
                      <Link
                        href="/return-policy"
                        className="font-semibold text-[#041F49] underline decoration-[#B88B32]/60 underline-offset-4 hover:text-[#0A3974]"
                      >
                        return policy
                      </Link>{" "}
                      explains what happens next.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          3. MELBOURNE LOCATION MAP SECTION (MATCHING FIGMA)
         ════════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Australian Custom Boxes Melbourne Location Map"
        className="w-full bg-white pb-12 sm:pb-16 lg:pb-20"
      >
        <div className="site-container">
          <div className="relative w-full h-[360px] sm:h-[420px] lg:h-[460px] overflow-hidden rounded-2xl border border-[#DCE4EF] bg-[#EEF2F7] shadow-[0_16px_44px_-12px_rgba(4,31,73,0.12)]">
            <iframe
              title={`Australian Custom Boxes — ${siteConfig.contact.address} map`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.contact.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Top-Left Floating Location Info Card matching Figma */}
            <div className="absolute top-4 left-4 right-4 sm:right-auto sm:w-[300px] rounded-xl border border-[#DCE4EF] bg-white/95 backdrop-blur-sm p-4 shadow-md">
              <p className="text-[13px] font-bold text-[#041F49]">
                Australian Custom Boxes
              </p>
              <p className="mt-1 text-[12px] text-[#475569] leading-snug">
                {siteConfig.contact.address} · Free shipping Australia-wide (no
                pickup)
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-[11.5px] text-[#475569]">
                <Clock className="w-3.5 h-3.5 text-[#B88B32] shrink-0" />
                <span>Mon–Fri · 9:00am – 5:00pm AEST/AEDT</span>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Melbourne+VIC+Australia"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#1976D2] hover:bg-[#1565C0] px-3.5 py-2 text-[12px] font-semibold text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                <span>Open in Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
