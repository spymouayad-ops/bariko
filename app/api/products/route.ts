import { NextRequest, NextResponse } from "next/server";
import { listProducts, createProduct } from "@/lib/db";

export async function GET() {
  return NextResponse.json(await listProducts());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const product = await createProduct({
    name: body.name,
    description: body.description,
    price: Number(body.price),
    weight: Number(body.weight),
    categoryId: body.categoryId,
    colors: body.colors || [],
    imageKey: body.imageKey || "chair",
    images: Array.isArray(body.images) ? body.images : [],
    videoUrl: body.videoUrl || "",
  });
  return NextResponse.json(product, { status: 201 });
}
