import { NextRequest, NextResponse } from "next/server";
import { getSettings } from "@/lib/db";
import { verifyPassword, createSession } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const settings = await getSettings();

  if (
    body.username !== settings.adminUser ||
    !verifyPassword(body.password, settings.adminPasswordHash)
  ) {
    return NextResponse.json(
      { error: "اسم المستخدم أو كلمة المرور غير صحيحة" },
      { status: 401 }
    );
  }

  await createSession(body.username);
  return NextResponse.json({ ok: true });
}
