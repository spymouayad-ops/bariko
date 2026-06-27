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
    const body = await req.json();
    const {
      name,
      description,
      price,
      weightKg,
      media,
      colors,
      categoryId,
      inStock,
      featured,
    } = body;

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description: description || "",
        price: parseFloat(price),
        weightKg: parseFloat(weightKg) || 1,
        media: JSON.stringify(media || []),
        colors: JSON.stringify(colors || []),
        categoryId,
        inStock: inStock !== false,
        featured: !!featured,
      },
      include: { category: true },
    });

    return NextResponse.json(product);
  } catch (err) {
    console.error("product update error", err);
    return NextResponse.json({ error: "فشل تعديل المنتج" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const { id } = await params;

  try {
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("product delete error", err);
    return NextResponse.json({ error: "فشل حذف المنتج" }, { status: 500 });
  }
}
