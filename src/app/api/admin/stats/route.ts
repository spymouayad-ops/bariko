import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const [productsCount, confirmedOrders, pendingOrders, statsRow, ordersByDay] =
    await Promise.all([
      prisma.product.count(),
      prisma.order.count({ where: { status: "confirmed" } }),
      prisma.order.count({ where: { status: "pending" } }),
      prisma.stats.findUnique({ where: { id: 1 } }),
      prisma.order.findMany({
        select: { createdAt: true, status: true, totalPrice: true },
        orderBy: { createdAt: "desc" },
        take: 200,
      }),
    ]);

  // تجميع آخر 14 يوماً للرسم البياني
  const days: { date: string; confirmed: number; pending: number; revenue: number }[] = [];
  const dayMap = new Map<string, { confirmed: number; pending: number; revenue: number }>();

  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    dayMap.set(key, { confirmed: 0, pending: 0, revenue: 0 });
  }

  for (const order of ordersByDay) {
    const key = order.createdAt.toISOString().slice(0, 10);
    if (dayMap.has(key)) {
      const entry = dayMap.get(key)!;
      if (order.status === "confirmed") {
        entry.confirmed += 1;
        entry.revenue += order.totalPrice;
      } else if (order.status === "pending") {
        entry.pending += 1;
      }
    }
  }

  for (const [date, val] of dayMap.entries()) {
    days.push({ date, ...val });
  }

  return NextResponse.json({
    productsCount,
    confirmedOrders,
    pendingOrders,
    deletedOrders: statsRow?.deletedOrders || 0,
    dailyStats: days,
  });
}
