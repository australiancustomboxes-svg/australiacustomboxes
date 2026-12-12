import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogArticleView from "@/components/blog/BlogArticleView";
import {
  blogArticles,
  getBlogArticleBySlug,
} from "@/config/blogArticlesData";
import { siteConfig } from "@/config/site";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    return {
      title: "Packaging guide not found",
      robots: { index: false, follow: true },
    };
  }

  const canonical = `${siteConfig.url.replace(/\/$/, "")}/blog/${article.slug}/`;

  return {
    title: { absolute: article.seoTitle },
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.seoTitle,
      description: article.metaDescription,
      images: [{ url: article.featuredImage, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [article.featuredImage],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) notFound();

  return <BlogArticleView article={article} />;
}
