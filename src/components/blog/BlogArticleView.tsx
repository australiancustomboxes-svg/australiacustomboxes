import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type {
  BlogArticle,
  BlogContentBlock,
} from "@/config/blogArticlesData";
import { blogArticles } from "@/config/blogArticlesData";
import { siteConfig } from "@/config/site";
import BlogArticleActions from "./BlogArticleActions";
import BlogQuoteRequestForm from "./BlogQuoteRequestForm";

interface BlogArticleViewProps {
  article: BlogArticle;
}

function getAnchorId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function ArticleBlock({ block }: { block: BlogContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "subheading":
      return (
        <h3
          id={getAnchorId(block.text)}
          className="scroll-mt-28 pt-2 text-[18px] font-bold leading-snug text-[#172B4D] sm:text-[20px]"
        >
          {block.text}
        </h3>
      );
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag
          className={`space-y-2 pl-5 ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </ListTag>
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto rounded-lg border border-[#E8E2D6]">
          <table className="w-full min-w-[520px] border-collapse text-left text-[12px] sm:text-[13px]">
            <thead className="bg-[#F8F3E9] text-[#172B4D]">
              <tr>
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="border-b border-[#E8E2D6] px-3 py-2.5 font-bold"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEE9E0] bg-white">
              {block.rows.map((row, rowIndex) => (
                <tr key={`${row[0]}-${rowIndex}`}>
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${cellIndex}-${cell}`}
                      className="px-3 py-2.5 align-top text-[#334155]"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && (
            <p className="border-t border-[#E8E2D6] bg-[#FAF8F3] px-3 py-2 text-[11px] text-[#64748B]">
              {block.caption}
            </p>
          )}
        </div>
      );
    case "callout":
      return (
        <aside className="rounded-r-lg border-l-2 border-[#F2B329] bg-[#FBF7EF] px-4 py-3 text-[13px] text-[#334155]">
          {block.text}
        </aside>
      );
  }
}

function ArticleBlocks({ blocks }: { blocks: BlogContentBlock[] }) {
  return (
    <div className="space-y-4 text-[14px] leading-[1.75] text-[#334155] sm:text-[15px]">
      {blocks.map((block, index) => (
        <ArticleBlock key={`${block.type}-${index}`} block={block} />
      ))}
    </div>
  );
}

export default function BlogArticleView({ article }: BlogArticleViewProps) {
  const articleUrl = `${siteConfig.url.replace(/\/$/, "")}/blog/${article.slug}/`;
  const relatedArticles = blogArticles.filter(
    (candidate) => candidate.slug !== article.slug
  );

  return (
    <>
      <header className="border-b border-[#EEE8DC] bg-[#FBF7EF]">
        <div className="site-container py-8 sm:py-11 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-[11px] text-[#64748B]"
          >
            <Link href="/blog" className="hover:text-[#041F49]">
              Journal
            </Link>
            <span className="mx-2" aria-hidden="true">
              /
            </span>
            <span>{article.category}</span>
          </nav>

          <div className="grid items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-14">
            <div className="max-w-[620px]">
              <span className="inline-flex rounded-sm bg-[#F2B329]/25 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#704B00]">
                {article.category}
              </span>
              <h1 className="mt-3 text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-[#172B4D] sm:text-[40px] lg:text-[48px]">
                {article.title}
              </h1>
              <p className="mt-4 max-w-[560px] text-[13px] leading-relaxed text-[#52627A] sm:text-[14px]">
                {article.excerpt}
              </p>
            </div>

            <div className="relative aspect-[1.55] overflow-hidden rounded-xl bg-[#E9E0D2] shadow-[0_12px_30px_-18px_rgba(4,31,73,0.35)]">
              <Image
                src={article.featuredImage}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="site-container py-7 sm:py-10 lg:py-12">
        <div className="grid items-start gap-6 lg:grid-cols-[150px_minmax(0,1fr)_230px] lg:gap-7 xl:grid-cols-[160px_minmax(0,1fr)_250px] xl:gap-8">
          <aside className="hidden lg:block">
            <nav
              aria-label="On this page"
              className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-xl bg-[#FBF7EF] p-4"
            >
              <h2 className="mb-3 text-[12px] font-bold text-[#172B4D]">
                On this page
              </h2>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#key-takeaways"
                    className="text-[11px] leading-snug text-[#334155] underline decoration-[#CBD5E1] underline-offset-2 hover:text-[#986400]"
                  >
                    Key takeaways
                  </a>
                </li>
                {article.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}-${getAnchorId(section.heading)}`}
                      className="block text-[11px] leading-snug text-[#334155] underline decoration-[#CBD5E1] underline-offset-2 hover:text-[#986400]"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#frequently-asked-questions"
                    className="text-[11px] leading-snug text-[#334155] underline decoration-[#CBD5E1] underline-offset-2 hover:text-[#986400]"
                  >
                    Frequently asked questions
                  </a>
                </li>
                <li>
                  <a
                    href="#conclusion"
                    className="text-[11px] leading-snug text-[#334155] underline decoration-[#CBD5E1] underline-offset-2 hover:text-[#986400]"
                  >
                    Final recommendation
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          <details className="rounded-lg border border-[#E8E2D6] bg-[#FBF7EF] p-4 lg:hidden">
            <summary className="cursor-pointer text-[13px] font-bold text-[#172B4D]">
              On this page
            </summary>
            <nav aria-label="On this page" className="pt-3">
              <ul className="grid gap-2 sm:grid-cols-2">
                <li>
                  <a href="#key-takeaways" className="text-[12px] underline">
                    Key takeaways
                  </a>
                </li>
                {article.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}-${getAnchorId(section.heading)}`}
                      className="text-[12px] underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#frequently-asked-questions"
                    className="text-[12px] underline"
                  >
                    Frequently asked questions
                  </a>
                </li>
                <li>
                  <a href="#conclusion" className="text-[12px] underline">
                    Final recommendation
                  </a>
                </li>
              </ul>
            </nav>
          </details>

          <main className="min-w-0">
            <section
              id="key-takeaways"
              aria-labelledby="key-takeaways-heading"
              className="scroll-mt-24 rounded-xl border border-[#F1E8D6] border-l-2 border-l-[#F2B329] bg-[#FBF7EF] p-4 sm:p-5"
            >
              <h2
                id="key-takeaways-heading"
                className="text-[15px] font-bold text-[#172B4D]"
              >
                Key takeaways
              </h2>
              <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-[#334155] sm:text-[13px]">
                {article.keyTakeaways.map((takeaway) => (
                  <li key={takeaway} className="flex gap-2">
                    <span className="text-[#986400]" aria-hidden="true">
                      •
                    </span>
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </section>

            <article className="mt-7 space-y-7 sm:mt-8 sm:space-y-9">
              <section aria-label="Introduction" className="space-y-4">
                {article.introduction.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[14px] leading-[1.75] text-[#334155] sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>

              {article.sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={`section-${index + 1}-${getAnchorId(section.heading)}`}
                  aria-labelledby={`section-heading-${index + 1}`}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2
                    id={`section-heading-${index + 1}`}
                    className="text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#172B4D] sm:text-[27px]"
                  >
                    {section.heading}
                  </h2>
                  <ArticleBlocks blocks={section.blocks} />
                </section>
              ))}

              <section
                id="frequently-asked-questions"
                aria-labelledby="faq-heading"
                className="scroll-mt-24 space-y-5"
              >
                <h2
                  id="faq-heading"
                  className="text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#172B4D] sm:text-[27px]"
                >
                  Frequently Asked Questions
                </h2>
                {article.faqs.map((faq) => (
                  <div key={faq.question} className="space-y-2">
                    <h3 className="text-[16px] font-bold leading-snug text-[#172B4D]">
                      {faq.question}
                    </h3>
                    <p className="text-[14px] leading-[1.75] text-[#334155]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </section>

              <section
                id="conclusion"
                aria-labelledby="conclusion-heading"
                className="scroll-mt-24 space-y-4"
              >
                <h2
                  id="conclusion-heading"
                  className="text-[22px] font-bold leading-tight tracking-[-0.025em] text-[#172B4D] sm:text-[27px]"
                >
                  {article.conclusion.heading}
                </h2>
                {article.conclusion.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[14px] leading-[1.75] text-[#334155] sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="rounded-xl border border-[#F1E8D6] bg-[#FBF7EF] p-5 sm:p-6">
                  <h3 className="text-[17px] font-bold text-[#172B4D]">
                    {article.conclusion.ctaTitle}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#52627A]">
                    {article.conclusion.ctaText}
                  </p>
                  <Link
                    href={article.conclusion.ctaHref}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#F2B329] px-4 py-2.5 text-[12px] font-bold text-[#041F49] transition-colors hover:bg-[#e3a51f]"
                  >
                    {article.conclusion.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </section>
            </article>
          </main>

          <aside className="space-y-3 lg:sticky lg:top-24">
            <BlogQuoteRequestForm articleTitle={article.title} />

            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(
                `site:${new URL(siteConfig.url).hostname}`
              )}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Find Australian Custom Boxes on Google to add it as a preferred source"
              className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 py-2.5 text-[10px] font-semibold text-[#334155] shadow-sm hover:border-[#CBD5E1]"
            >
              <span className="text-[14px] font-extrabold text-[#4285F4]" aria-hidden="true">
                G
              </span>
              <span>Add to Google Preferred Sources</span>
            </a>

            <BlogArticleActions title={article.title} url={articleUrl} />
          </aside>
        </div>
      </div>

      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="keep-reading-heading"
          className="border-t border-[#E5EAF1] bg-[#F4F7FB] py-10 sm:py-14"
        >
          <div className="site-container">
            <h2
              id="keep-reading-heading"
              className="mb-6 text-[26px] font-bold tracking-tight text-[#172B4D] sm:text-[32px]"
            >
              Keep reading
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.slice(0, 3).map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#E5EAF1] bg-white"
                >
                  <div className="relative aspect-[3/2] overflow-hidden bg-[#E9E0D2]">
                    <Image
                      src={related.featuredImage}
                      alt={related.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[9px] font-bold uppercase tracking-[0.12em] text-[#986400]">
                      {related.category}
                    </span>
                    <h3 className="mt-1 text-[15px] font-bold leading-snug text-[#172B4D] group-hover:text-[#986400]">
                      {related.title}
                    </h3>
                    <p className="mt-2 text-[12px] leading-relaxed text-[#64748B]">
                      {related.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
