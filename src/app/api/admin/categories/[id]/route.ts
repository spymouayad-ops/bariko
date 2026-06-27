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
    const { name } = await req.json();
    const category = await prisma.category.update({
      where: { id },
      data: { name },
    });
    return NextResponse.json(category);
  } catch (err) {
    console.error("category update error", err);
    return NextResponse.json({ error: "فشل تعديل الفئة" }, { status: 500 });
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
    const productsCount = await prisma.product.count({
      where: { categoryId: id },
    });
    if (productsCount > 0) {
      return NextResponse.json(
        {
          error: `لا يمكن حذف هذه الفئة لأنها تحتوي على ${productsCount} منتج. يرجى نقل أو حذف المنتجات أولاً.`,
        },
        { status: 400 }
      );
    }

    await prisma.category.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("category delete error", err);
    return NextResponse.json({ error: "فشل حذف الفئة" }, { status: 500 });
  }
}
