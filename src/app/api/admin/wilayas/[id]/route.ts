import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const { pricePerKg } = await req.json();
    const wilaya = await prisma.wilaya.update({
      where: { id },
      data: { pricePerKg: parseFloat(pricePerKg) },
    });
    return NextResponse.json(wilaya);
  } catch (err) {
    console.error("wilaya update error", err);
    return NextResponse.json({ error: "فشل تعديل سعر التوصيل" }, { status: 500 });
  }
}
