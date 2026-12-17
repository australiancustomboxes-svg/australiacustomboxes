import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProducts, getProductBySlug } from "@/config/productsData";
import { getProductContentDoc } from "@/config/productContentData";
import ProductDetailView from "@/components/product/ProductDetailView";
import { buildProductSchema, serializeJsonLd } from "@/lib/seo/schema";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  const productDoc = getProductContentDoc(product.slug);
  const title = productDoc?.metaTitle || `${product.title} | Australian Custom Boxes`;
  const description =
    productDoc?.metaDescription ||
    `Order ${product.title.toLowerCase()} printed with your branding in Australia. Minimum order ${product.minQty}, starting from ${product.startingPrice} per unit.`;
  const canonical = `https://www.australiancustomboxes.com.au/product/${product.slug}/`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const productDoc = getProductContentDoc(product.slug);
  const productSchema = buildProductSchema(product, productDoc);

  return (
    <div className="w-full bg-white select-none">
      <ProductDetailView
        key={product.id}
        product={product}
        relatedProducts={related}
        contentDoc={productDoc}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema) }}
      />
    </div>
  );
}
