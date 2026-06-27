import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });
  return NextResponse.json(
    settings || {
      siteName: "Bariko",
      heroVideoUrl: "",
      heroVideoType: "url",
      facebookUrl: "",
      instagramUrl: "",
      tiktokUrl: "",
      whatsappNumber: "",
      phoneNumber: "",
      address: "",
    }
  );
}
