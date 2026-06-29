import { NextRequest, NextResponse } from "next/server";
import { listDeliveryRates, setDeliveryRate } from "@/lib/db";

export async function GET() {
  return NextResponse.json(await listDeliveryRates());
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const rates = await setDeliveryRate(body.wilayaCode, Number(body.pricePerKg));
  return NextResponse.json(rates);
}
