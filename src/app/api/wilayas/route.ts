import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const wilayas = await prisma.wilaya.findMany({
    include: { baladiyas: true },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(wilayas);
}
