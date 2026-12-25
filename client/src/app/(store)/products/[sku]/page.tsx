import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { getProductBySku, PRODUCTS } from "@/data/products.data";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ sku: p.sku }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ sku: string }>;
}): Promise<Metadata> {
  const { sku } = await params;
  const product = getProductBySku(decodeURIComponent(sku));
  if (!product) {
    return { title: "Product Not Found — Mintory" };
  }
  return {
    title: `${product.name} (${product.sku}) — Mintory`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ sku: string }>;
  searchParams: Promise<{ offer?: string }>;
}) {
  const { sku } = await params;
  const { offer } = await searchParams;

  const product = getProductBySku(decodeURIComponent(sku));
  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} offerId={offer} />;
}
