import { NextRequest, NextResponse } from "next/server";
import { getProduct, updateProduct, deleteProduct } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  return NextResponse.json(product);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const product = await updateProduct(id, {
    name: body.name,
    description: body.description,
    price: body.price !== undefined ? Number(body.price) : undefined,
    weight: body.weight !== undefined ? Number(body.weight) : undefined,
    categoryId: body.categoryId,
    colors: body.colors,
    imageKey: body.imageKey,
    images: Array.isArray(body.images) ? body.images : undefined,
    videoUrl: body.videoUrl !== undefined ? body.videoUrl : undefined,
  });
  if (!product) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  return NextResponse.json(product);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await deleteProduct(id);
  return NextResponse.json({ ok: true });
}
