import { NextRequest, NextResponse } from "next/server";
import { addBaladiya, removeBaladiya, listCustomBaladiyat } from "@/lib/db";

export async function GET() {
  return NextResponse.json(await listCustomBaladiyat());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await addBaladiya(body.wilayaCode, body.name);
  return NextResponse.json(result);
}

export async function DELETE(req: NextRequest) {
  const body = await req.json();
  const result = await removeBaladiya(body.wilayaCode, body.name);
  return NextResponse.json(result);
}
