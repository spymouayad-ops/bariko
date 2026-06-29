import { NextRequest, NextResponse } from "next/server";
import { getSettings, updateSettings } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

export async function GET() {
  const settings = await getSettings();
  const { adminPasswordHash, ...safe } = settings;
  return NextResponse.json(safe);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const patch: Record<string, unknown> = {
    siteName: body.siteName,
    tagline: body.tagline,
    heroVideoUrl: body.heroVideoUrl,
    phone: body.phone,
    address: body.address,
    facebook: body.facebook,
    instagram: body.instagram,
    tiktok: body.tiktok,
    whatsapp: body.whatsapp,
    adminUser: body.adminUser,
  };
  if (body.newPassword) {
    patch.adminPasswordHash = hashPassword(body.newPassword);
  }
  const settings = await updateSettings(patch);
  const { adminPasswordHash, ...safe } = settings;
  return NextResponse.json(safe);
}
