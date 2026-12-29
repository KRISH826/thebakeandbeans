import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MENU_ITEMS } from "@/data/menu";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return MENU_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = MENU_ITEMS.find((m) => m.slug === slug);
  if (!item) return { title: "Cake Not Found | The Bake & Beans" };

  return {
    title: `${item.name} — Sizes & Ordering | The Bake & Beans`,
    description: item.fullDesc,
    alternates: {
      canonical: `/cakes/${item.slug}`,
    },
    openGraph: {
      title: `${item.name} | The Bake & Beans by Ranjana Tudu`,
      description: item.shortDesc,
      images: [{ url: item.image, alt: item.name }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = MENU_ITEMS.find((m) => m.slug === slug);
  if (!item) notFound();

  const related = MENU_ITEMS.filter((m) => m.id !== item.id).slice(0, 4);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    description: item.fullDesc,
    image: `https://thebakeandbeans.com${item.image}`,
    brand: {
      "@type": "Brand",
      name: "The Bake & Beans by Ranjana Tudu",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: item.rating,
      reviewCount: item.reviewCount,
    },
    offers: item.variants.map((v) => ({
      "@type": "Offer",
      name: `${item.name} — ${v.label}`,
      price: v.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductDetailClient item={item} related={related} />
    </>
  );
}
