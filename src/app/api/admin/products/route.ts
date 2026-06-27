import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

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

    if (!name || !price || !categoryId) {
      return NextResponse.json(
        { error: "يرجى تعبئة اسم المنتج والسعر والفئة" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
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

    return NextResponse.json(product, { status: 201 });
  } catch (err) {
    console.error("product creation error", err);
    return NextResponse.json({ error: "فشل إنشاء المنتج" }, { status: 500 });
  }
}
