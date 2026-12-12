"use client";

import { useState } from "react";

interface BlogArticleActionsProps {
  title: string;
  url: string;
}

export default function BlogArticleActions({
  title,
  url,
}: BlogArticleActionsProps) {
  const [copyStatus, setCopyStatus] = useState("");
  const [shareStatus, setShareStatus] = useState("");

  const copyText = async (value: string, setStatus: (status: string) => void) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("Copied to clipboard.");
    } catch {
      setStatus("Copy failed. Please copy the text manually.");
    }
  };

  const prompt = `Summarise this packaging guide and list the practical recommendations: "${title}" — ${url}`;

  const shareArticle = async () => {
    if (!navigator.share) {
      await copyText(url, setShareStatus);
      return;
    }

    try {
      await navigator.share({ title, url });
      setShareStatus("Article shared.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setShareStatus("Sharing failed. You can copy the article link instead.");
    }
  };

  return (
    <>
      <section
        aria-labelledby="ask-ai-heading"
        className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
      >
        <h2 id="ask-ai-heading" className="text-[14px] font-bold text-[#172B4D]">
          Ask AI about this article
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-[#64748B]">
          Get a summary and practical takeaways.
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <a
            href="https://chatgpt.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[10px] font-medium text-[#334155] hover:border-[#041F49]"
          >
            ChatGPT
          </a>
          <a
            href="https://www.perplexity.ai/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[10px] font-medium text-[#334155] hover:border-[#041F49]"
          >
            Perplexity
          </a>
          <a
            href="https://gemini.google.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[#E2E8F0] px-2.5 py-1 text-[10px] font-medium text-[#334155] hover:border-[#041F49]"
          >
            Google AI
          </a>
        </div>
        <button
          type="button"
          onClick={() => void copyText(prompt, setCopyStatus)}
          className="mt-3 text-left text-[11px] font-semibold text-[#082E63] underline underline-offset-2 hover:text-[#986400]"
        >
          Copy prompt
        </button>
        {copyStatus && (
          <p role="status" className="mt-1 text-[11px] text-[#64748B]">
            {copyStatus}
          </p>
        )}
      </section>

      <section
        aria-labelledby="share-article-heading"
        className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm"
      >
        <h2
          id="share-article-heading"
          className="text-[14px] font-bold text-[#172B4D]"
        >
          Share article
        </h2>
        <div className="mt-3 flex items-center gap-2">
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on Facebook"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] text-[11px] font-bold text-[#334155] hover:border-[#041F49]"
          >
            f
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on LinkedIn"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] text-[10px] font-bold text-[#334155] hover:border-[#041F49]"
          >
            in
          </a>
          <a
            href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Share on X"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] text-[10px] font-bold text-[#334155] hover:border-[#041F49]"
          >
            X
          </a>
          <button
            type="button"
            onClick={() => void shareArticle()}
            aria-label="Share or copy article link"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2E8F0] text-[12px] text-[#334155] hover:border-[#041F49]"
          >
            ↗
          </button>
        </div>
        {shareStatus && (
          <p role="status" className="mt-2 text-[11px] text-[#64748B]">
            {shareStatus}
          </p>
        )}
      </section>
    </>
  );
}
