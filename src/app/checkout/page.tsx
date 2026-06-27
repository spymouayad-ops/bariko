import { prisma } from "@/lib/prisma";
import SiteShell from "@/components/SiteShell";
import CheckoutClient from "@/components/CheckoutClient";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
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
      <CheckoutClient />
    </SiteShell>
  );
}
