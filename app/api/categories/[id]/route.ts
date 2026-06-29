import { NextRequest, NextResponse } from "next/server";
import { updateCategory, deleteCategory } from "@/lib/db";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const category = await updateCategory(id, { name: body.name, slug: body.slug });
  if (!category) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  return NextResponse.json(category);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await deleteCategory(id);
  return NextResponse.json({ ok: true });
}
