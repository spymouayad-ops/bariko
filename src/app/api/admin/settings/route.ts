import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PUT(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      siteName,
      heroVideoUrl,
      heroVideoType,
      facebookUrl,
      instagramUrl,
      tiktokUrl,
      whatsappNumber,
      phoneNumber,
      address,
    } = body;

    const settings = await prisma.settings.upsert({
      where: { id: 1 },
      update: {
        ...(siteName !== undefined && { siteName }),
        ...(heroVideoUrl !== undefined && { heroVideoUrl }),
        ...(heroVideoType !== undefined && { heroVideoType }),
        ...(facebookUrl !== undefined && { facebookUrl }),
        ...(instagramUrl !== undefined && { instagramUrl }),
        ...(tiktokUrl !== undefined && { tiktokUrl }),
        ...(whatsappNumber !== undefined && { whatsappNumber }),
        ...(phoneNumber !== undefined && { phoneNumber }),
        ...(address !== undefined && { address }),
      },
      create: {
        id: 1,
        siteName: siteName || "Bariko",
        heroVideoUrl: heroVideoUrl || "",
        heroVideoType: heroVideoType || "url",
        facebookUrl: facebookUrl || "",
        instagramUrl: instagramUrl || "",
        tiktokUrl: tiktokUrl || "",
        whatsappNumber: whatsappNumber || "",
        phoneNumber: phoneNumber || "",
        address: address || "",
      },
    });

    return NextResponse.json(settings);
  } catch (err) {
    console.error("settings update error", err);
    return NextResponse.json({ error: "فشل حفظ الإعدادات" }, { status: 500 });
  }
}
