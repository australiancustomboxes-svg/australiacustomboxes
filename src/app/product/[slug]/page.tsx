import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProducts, getProductBySlug } from "@/config/productsData";
import { getProductContentDoc } from "@/config/productContentData";
import ProductDetailView from "@/components/product/ProductDetailView";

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
    `Order ${product.title.toLowerCase()} printed with your branding in Australia. Minimum order ${product.minOrder}, starting from ${product.startingPrice} per unit.`;
  const canonical = `https://australiancustomboxes.com.au/product/${product.slug}/`;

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
  const productUrl = `https://australiancustomboxes.com.au/product/${product.slug}/`;

  const productSchema = productDoc
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            name: productDoc.h1 || product.title,
            description: productDoc.schemaProductDescription,
            brand: { "@type": "Brand", name: "Australian Custom Boxes" },
            material: productDoc.schemaMaterial || product.material,
            category: productDoc.schemaCategory || product.categoryTitle,
            url: productUrl,
            offers: {
              "@type": "Offer",
              price: productDoc.schemaPrice || product.startingPrice.replace(/^\$/, ""),
              priceCurrency: "AUD",
              eligibleQuantity: { "@type": "QuantitativeValue", minValue: 1000 },
              availability: "https://schema.org/MadeToOrder",
              itemCondition: "https://schema.org/NewCondition",
            },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://australiancustomboxes.com.au/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: product.categoryTitle,
                item: `https://australiancustomboxes.com.au/${product.categorySlug}/`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: productDoc.h1 || product.title,
                item: productUrl,
              },
            ],
          },
          ...(productDoc.faqs.length > 0
            ? [
                {
                  "@type": "FAQPage",
                  mainEntity: productDoc.faqs.map((f) => ({
                    "@type": "Question",
                    name: f.question,
                    acceptedAnswer: { "@type": "Answer", text: f.answer },
                  })),
                },
              ]
            : []),
        ],
      }
    : null;

  return (
    <div className="w-full bg-white select-none">
      <ProductDetailView
        key={product.id}
        product={product}
        relatedProducts={related}
        contentDoc={productDoc}
      />
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
    </div>
  );
}
