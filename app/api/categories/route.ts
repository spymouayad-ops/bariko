import { NextRequest, NextResponse } from "next/server";
import { listCategories, createCategory } from "@/lib/db";

export async function GET() {
  return NextResponse.json(await listCategories());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const slug =
    body.slug ||
    body.name
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase();
  const category = await createCategory(body.name, slug);
  return NextResponse.json(category, { status: 201 });
}
