import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { calculateDeliveryFee } from "@/lib/delivery";

type IncomingItem = {
  productId: string;
  color: string;
  quantity: number;
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      phone,
      wilayaName,
      baladiyaName,
      address,
      notes,
      items,
    } = body as {
      firstName: string;
      lastName: string;
      phone: string;
      wilayaName: string;
      baladiyaName: string;
      address?: string;
      notes?: string;
      items: IncomingItem[];
    };

    if (!firstName || !lastName || !phone || !wilayaName || !baladiyaName) {
      return NextResponse.json(
        { error: "يرجى تعبئة جميع المعلومات المطلوبة" },
        { status: 400 }
      );
    }

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "السلة فارغة" },
        { status: 400 }
      );
    }

    // التحقق من المنتجات والأسعار من قاعدة البيانات (عدم الوثوق بالواجهة)
    const productIds = items.map((i) => i.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });
    const productMap = new Map(products.map((p) => [p.id, p]));

    let productsTotal = 0;
    let totalWeight = 0;
    const orderItemsData: {
      productId: string;
      name: string;
      price: number;
      weightKg: number;
      color: string;
      quantity: number;
    }[] = [];

    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product) continue;
      const qty = Math.max(1, item.quantity || 1);
      productsTotal += product.price * qty;
      totalWeight += product.weightKg * qty;
      orderItemsData.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        weightKg: product.weightKg,
        color: item.color || "",
        quantity: qty,
      });
    }

    if (orderItemsData.length === 0) {
      return NextResponse.json(
        { error: "تعذر إيجاد المنتجات المطلوبة" },
        { status: 400 }
      );
    }

    // إيجاد سعر التوصيل حسب الولاية/البلدية
    const wilaya = await prisma.wilaya.findUnique({
      where: { name: wilayaName },
      include: { baladiyas: true },
    });

    let deliveryFee = 0;
    if (wilaya) {
      const baladiya = wilaya.baladiyas.find((b) => b.name === baladiyaName);
      deliveryFee = calculateDeliveryFee(totalWeight, {
        wilayaPricePerKg: wilaya.pricePerKg,
        baladiyaPricePerKg: baladiya?.pricePerKg ?? null,
      });
    }

    const totalPrice = productsTotal + deliveryFee;

    const order = await prisma.order.create({
      data: {
        firstName,
        lastName,
        phone,
        wilayaName,
        baladiyaName,
        address: address || "",
        notes: notes || "",
        status: "pending",
        totalWeight,
        deliveryFee,
        productsTotal,
        totalPrice,
        items: {
          create: orderItemsData,
        },
      },
      include: { items: true },
    });

    return NextResponse.json(order, { status: 201 });
  } catch (err) {
    console.error("order creation error", err);
    return NextResponse.json(
      { error: "حدث خطأ أثناء إنشاء الطلب" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");

  const where: Record<string, unknown> = {};
  if (status) where.status = status;

  const orders = await prisma.order.findMany({
    where,
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}
