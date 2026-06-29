import { NextRequest, NextResponse } from "next/server";
import { updateOrderStatus } from "@/lib/db";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const status = body.status as "confirmed" | "deleted" | "pending";
  const order = await updateOrderStatus(id, status);
  if (!order) return NextResponse.json({ error: "غير موجود" }, { status: 404 });
  return NextResponse.json(order);
}
