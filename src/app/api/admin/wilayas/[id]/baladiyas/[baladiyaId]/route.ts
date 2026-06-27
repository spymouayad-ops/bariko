import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; baladiyaId: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const { baladiyaId } = await params;

  try {
    const { pricePerKg } = await req.json();
    // pricePerKg null أو فارغ = استخدام سعر الولاية الافتراضي
    const value =
      pricePerKg === null || pricePerKg === "" || pricePerKg === undefined
        ? null
        : parseFloat(pricePerKg);

    const baladiya = await prisma.baladiya.update({
      where: { id: baladiyaId },
      data: { pricePerKg: value },
    });
    return NextResponse.json(baladiya);
  } catch (err) {
    console.error("baladiya update error", err);
    return NextResponse.json({ error: "فشل تعديل سعر التوصيل" }, { status: 500 });
  }
}
