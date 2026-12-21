"use client";

import { useState, type FormEvent } from "react";
import { sanitizePlainText } from "@/lib/security/sanitize";
import { useRouter } from "next/navigation";
import { submitLead } from "@/lib/forms/web3forms";
import { THANK_YOU_PATH, newReferenceId, saveQuoteSummary } from "@/lib/forms/thankYou";

interface BlogQuoteRequestFormProps {
  articleTitle: string;
}

export default function BlogQuoteRequestForm({
  articleTitle,
}: BlogQuoteRequestFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    // Hidden honeypot: real visitors never fill it.
    if (String(formData.get("company_website") || "").trim()) return;

    const name = sanitizePlainText(String(formData.get("name") || ""));
    const email = sanitizePlainText(String(formData.get("email") || ""));
    const phone = sanitizePlainText(String(formData.get("phone") || ""));

    setStatus("sending");
    setError("");
    const referenceId = newReferenceId();
    const result = await submitLead({
      subject: `New quote request from blog: ${articleTitle} (${referenceId})`,
      formName: "Blog article quote form",
      name,
      email,
      phone,
      fields: { "Reference": referenceId, "Article": articleTitle },
    });
    if (result.ok) {
      saveQuoteSummary({ name, referenceId });
      setStatus("sent");
      form.reset();
      router.push(THANK_YOU_PATH);
    } else {
      setStatus("error");
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <section
      aria-labelledby="article-quote-heading"
      className="rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-sm sm:p-4"
    >
      <h2
        id="article-quote-heading"
        className="text-[13px] font-bold text-[#172B4D]"
      >
        Get a packaging quote
      </h2>
      <p className="mt-1 text-[10px] leading-relaxed text-[#64748B]">
        Leave your details and our team will get back to you.
      </p>

      <form onSubmit={handleSubmit} className="mt-2.5 space-y-2">
        <input
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div>
          <label
            htmlFor="blog-quote-name"
            className="mb-1 block text-[9px] font-semibold text-[#334155]"
          >
            Full name *
          </label>
          <input
            id="blog-quote-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="h-8 w-full rounded-md border border-[#DCE3EB] bg-[#F8FAFC] px-2 text-[11px] text-[#172B4D] outline-none focus:border-[#F2B329] focus:ring-2 focus:ring-[#F2B329]/20"
          />
        </div>
        <div>
          <label
            htmlFor="blog-quote-email"
            className="mb-1 block text-[9px] font-semibold text-[#334155]"
          >
            Email address *
          </label>
          <input
            id="blog-quote-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="h-8 w-full rounded-md border border-[#DCE3EB] bg-[#F8FAFC] px-2 text-[11px] text-[#172B4D] outline-none focus:border-[#F2B329] focus:ring-2 focus:ring-[#F2B329]/20"
          />
        </div>
        <div>
          <label
            htmlFor="blog-quote-phone"
            className="mb-1 block text-[9px] font-semibold text-[#334155]"
          >
            Phone number *
          </label>
          <input
            id="blog-quote-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className="h-8 w-full rounded-md border border-[#DCE3EB] bg-[#F8FAFC] px-2 text-[11px] text-[#172B4D] outline-none focus:border-[#F2B329] focus:ring-2 focus:ring-[#F2B329]/20"
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-[#F2B329] px-3 py-2 text-[10px] font-bold text-[#041F49] transition-colors hover:bg-[#e3a51f] disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Request a quote"}
        </button>
      </form>

      {status === "sent" && (
        <p role="status" className="mt-2 text-[10px] leading-relaxed text-[#15803D]">
          Thanks! Your request has been sent. Our team will be in touch shortly.
        </p>
      )}
      {status === "error" && (
        <p role="alert" className="mt-2 text-[10px] leading-relaxed text-[#B91C1C]">
          {error}
        </p>
      )}
    </section>
  );
}
