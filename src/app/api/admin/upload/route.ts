import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { getAdminSession } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_IMAGE_SIZE = 15 * 1024 * 1024; // 15MB
const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "غير مخوّل" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "لم يتم إرسال أي ملف" }, { status: 400 });
    }

    const isVideo = file.type.startsWith("video/");
    const isImage = file.type.startsWith("image/");

    if (!isVideo && !isImage) {
      return NextResponse.json(
        { error: "نوع الملف غير مدعوم، يرجى رفع صورة أو فيديو" },
        { status: 400 }
      );
    }

    const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_IMAGE_SIZE;
    if (file.size > maxSize) {
      return NextResponse.json(
        {
          error: isVideo
            ? "حجم الفيديو كبير جداً (الحد الأقصى 100 ميغابايت)"
            : "حجم الصورة كبير جداً (الحد الأقصى 15 ميغابايت)",
        },
        { status: 400 }
      );
    }

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json(
        {
          error:
            "التخزين السحابي غير مفعّل بعد. يرجى ربط Vercel Blob من إعدادات المشروع.",
        },
        { status: 503 }
      );
    }

    const ext = file.name.split(".").pop() || (isVideo ? "mp4" : "jpg");
    const filename = `bariko/${isVideo ? "videos" : "images"}/${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${ext}`;

    const blob = await put(filename, file, {
      access: "public",
      addRandomSuffix: false,
    });

    return NextResponse.json({
      url: blob.url,
      type: isVideo ? "video" : "image",
    });
  } catch (err) {
    console.error("upload error", err);
    return NextResponse.json({ error: "فشل رفع الملف" }, { status: 500 });
  }
}
