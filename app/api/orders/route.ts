import { NextRequest, NextResponse } from "next/server";
import { listOrders, createOrder, getProduct, getRateForWilaya } from "@/lib/db";
import { getWilayaByCode } from "@/lib/wilayas";

export async function GET() {
  return NextResponse.json(await listOrders());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const product = await getProduct(body.productId);
  if (!product) {
    return NextResponse.json({ error: "المنتج غير موجود" }, { status: 404 });
  }
  const wilaya = getWilayaByCode(body.wilayaCode);
  if (!wilaya) {
    return NextResponse.json({ error: "ولاية غير صحيحة" }, { status: 400 });
  }

  const quantity = Math.max(1, Number(body.quantity) || 1);
  const totalWeight = product.weight * quantity;
  const pricePerKg = await getRateForWilaya(body.wilayaCode);
  const deliveryPrice = Math.round(totalWeight * pricePerKg);
  const total = product.price * quantity + deliveryPrice;

  const order = await createOrder({
    productId: product.id,
    productName: product.name,
    productImageKey: product.imageKey,
    color: body.color,
    quantity,
    unitPrice: product.price,
    unitWeight: product.weight,
    firstName: body.firstName,
    lastName: body.lastName,
    phone: body.phone,
    wilayaCode: wilaya.code,
    wilayaName: wilaya.name,
    baladiya: body.baladiya,
    deliveryPrice,
    total,
  });

  return NextResponse.json(order, { status: 201 });
}
