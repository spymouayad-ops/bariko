import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const { status } = body as { status: "pending" | "confirmed" | "deleted" };

  if (!["pending", "confirmed", "deleted"].includes(status)) {
    return NextResponse.json({ error: "حالة غير صحيحة" }, { status: 400 });
  }

  const order = await prisma.order.update({
    where: { id },
    data: { status },
  });

  if (status === "deleted") {
    await prisma.stats.upsert({
      where: { id: 1 },
      update: { deletedOrders: { increment: 1 } },
      create: { id: 1, deletedOrders: 1 },
    });
  }

  return NextResponse.json(order);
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

  await prisma.order.delete({ where: { id } });

  await prisma.stats.upsert({
    where: { id: 1 },
    update: { deletedOrders: { increment: 1 } },
    create: { id: 1, deletedOrders: 1 },
  });

  return NextResponse.json({ success: true });
}
