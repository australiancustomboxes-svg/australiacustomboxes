"use client";

import { useState, type FormEvent } from "react";

interface BlogQuoteRequestFormProps {
  articleTitle: string;
}

export default function BlogQuoteRequestForm({
  articleTitle,
}: BlogQuoteRequestFormProps) {
  const [preparedRequest, setPreparedRequest] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const request = [
      "Hi Australian Custom Boxes,",
      "",
      "I'd like help choosing packaging and would like a quote.",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Article: ${articleTitle}`,
    ].join("\n");

    setPreparedRequest(request);
    setStatus("");

    try {
      await navigator.clipboard.writeText(request);
      setStatus("Request copied. Paste it into a message to send.");
    } catch {
      setStatus("Request ready below. Select and copy it to send.");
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
        Prepare a request you can copy and send.
      </p>

      <form onSubmit={handleSubmit} className="mt-2.5 space-y-2">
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
          className="w-full rounded-full bg-[#F2B329] px-3 py-2 text-[10px] font-bold text-[#041F49] transition-colors hover:bg-[#e3a51f]"
        >
          Prepare request
        </button>
      </form>

      {status && (
        <p role="status" className="mt-2 text-[10px] leading-relaxed text-[#475569]">
          {status}
        </p>
      )}
      {preparedRequest && (
        <textarea
          aria-label="Prepared quote request"
          readOnly
          rows={5}
          value={preparedRequest}
          className="mt-2.5 w-full resize-y rounded-md border border-[#DCE3EB] bg-[#F8FAFC] p-2 text-[10px] leading-relaxed text-[#334155]"
        />
      )}
    </section>
  );
}
