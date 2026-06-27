import { prisma } from "@/lib/prisma";
import SiteShell from "@/components/SiteShell";
import ProductsPageClient from "@/components/ProductsPageClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "الفئات والمنتجات | Bariko",
};

export default async function FuyatPage() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });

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
      <ProductsPageClient />
    </SiteShell>
  );
}
