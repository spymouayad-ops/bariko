import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import ProductDetailClient from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, settings] = await Promise.all([
    prisma.product.findUnique({
      where: { id },
      include: { category: true },
    }),
    prisma.settings.findUnique({ where: { id: 1 } }),
  ]);

  if (!product) notFound();

  return (
    <SiteShell
      settings={
        settings || {
          siteName: "Bariko",
          facebookUrl: "",
          instagramUrl: "",
          tiktokUrl: "",
          whatsappNumber: "",
          phoneNumber: "",
          address: "",
        }
      }
    >
      <ProductDetailClient product={product} />
    </SiteShell>
  );
}
