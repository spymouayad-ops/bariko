"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X, Loader2 } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import type { Category, Product, ProductColor } from "@/lib/types";

const IMAGE_KEYS = [
  { key: "bed", label: "سرير" },
  { key: "table", label: "طاولة" },
  { key: "cabinet", label: "خزانة" },
  { key: "sofa", label: "كنبة" },
  { key: "chair", label: "كرسي" },
];

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState(product?.name || "");
  const [description, setDescription] = useState(product?.description || "");
  const [price, setPrice] = useState(product?.price?.toString() || "");
  const [weight, setWeight] = useState(product?.weight?.toString() || "");
  const [categoryId, setCategoryId] = useState(product?.categoryId || "");
  const [imageKey, setImageKey] = useState(product?.imageKey || "chair");
  const [colors, setColors] = useState<ProductColor[]>(
    product?.colors || [{ name: "بني جوزي", hex: "#5b3a29" }]
  );
  const [images, setImages] = useState<string[]>(product?.images || []);
  const [videoUrl, setVideoUrl] = useState(product?.videoUrl || "");
  const [videoMode, setVideoMode] = useState<"url" | "upload">(
    product?.videoUrl?.startsWith("data:") ? "upload" : "url"
  );
  const [mediaError, setMediaError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((c) => {
        setCategories(c);
        if (!categoryId && c[0]) setCategoryId(c[0].id);
      });
  }, []);

  function addColor() {
    setColors([...colors, { name: "", hex: "#999999" }]);
  }
  function updateColor(i: number, patch: Partial<ProductColor>) {
    setColors(colors.map((c, idx) => (idx === i ? { ...c, ...patch } : c)));
  }
  function removeColor(i: number) {
    setColors(colors.filter((_, idx) => idx !== i));
  }

  function compressImage(file: File, maxSize = 1000, quality = 0.75): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result as string;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleImagesUpload(files: FileList | null) {
    if (!files) return;
    setMediaError("");
    const list = Array.from(files).slice(0, 8 - images.length);
    try {
      const compressed = await Promise.all(list.map((f) => compressImage(f)));
      setImages((prev) => [...prev, ...compressed]);
    } catch {
      setMediaError("تعذّر معالجة إحدى الصور. حاول بصيغة أخرى (JPG/PNG).");
    }
  }

  function removeImage(i: number) {
    setImages((prev) => prev.filter((_, idx) => idx !== i));
  }

  function handleVideoUpload(file: File | null) {
    if (!file) return;
    setMediaError("");
    const MAX_MB = 12;
    if (file.size > MAX_MB * 1024 * 1024) {
      setMediaError(`حجم الفيديو كبير جدًا. الحد الأقصى ${MAX_MB} ميغابايت — يفضّل استخدام رابط فيديو خارجي بدلًا من الرفع المباشر.`);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setVideoUrl(reader.result as string);
    reader.onerror = () => setMediaError("تعذّر رفع الفيديو.");
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name,
      description,
      price: Number(price),
      weight: Number(weight),
      categoryId,
      imageKey,
      colors: colors.filter((c) => c.name && c.hex),
      images,
      videoUrl,
    };
    try {
      if (product) {
        await fetch(`/api/products/${product.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
      router.push("/admin/dashboard/products");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-5">
        <div>
          <label className="text-sm font-medium mb-1.5 block">اسم المنتج</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
          />
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">الوصف</label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-sm font-medium mb-1.5 block">السعر (دج)</label>
            <input
              required
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">الوزن (kg)</label>
            <input
              required
              type="number"
              min={0}
              step="0.5"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
            <p className="text-xs text-[var(--walnut-soft)] mt-1">يُستخدم لحساب سعر التوصيل</p>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">الفئة</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">الألوان المتوفرة</label>
          <div className="space-y-2">
            {colors.map((c, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="color"
                  value={c.hex}
                  onChange={(e) => updateColor(i, { hex: e.target.value })}
                  className="w-10 h-9 rounded border border-[var(--line)] cursor-pointer"
                />
                <input
                  placeholder="اسم اللون (مثال: بني جوزي)"
                  value={c.name}
                  onChange={(e) => updateColor(i, { name: e.target.value })}
                  className="flex-1 bg-white border border-[var(--line)] rounded-lg px-3 py-2 text-sm outline-none focus-ring"
                />
                <button type="button" onClick={() => removeColor(i)} className="p-2 text-[var(--terracotta)]">
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addColor}
            className="flex items-center gap-1.5 text-sm text-[var(--sage)] mt-2"
          >
            <Plus size={15} /> إضافة لون
          </button>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">صور المنتج (يمكن اختيار أكثر من صورة)</label>
          <div className="flex flex-wrap gap-3 mb-2">
            {images.map((img, i) => (
              <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-[var(--line)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 left-1 bg-black/60 text-white rounded-full p-0.5"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
            {images.length < 8 && (
              <label className="w-20 h-20 rounded-lg border-2 border-dashed border-[var(--line)] flex flex-col items-center justify-center cursor-pointer text-[var(--walnut-soft)] hover:border-[var(--terracotta)]">
                <Plus size={18} />
                <span className="text-[10px] mt-0.5">إضافة</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => handleImagesUpload(e.target.files)}
                />
              </label>
            )}
          </div>
          <p className="text-xs text-[var(--walnut-soft)]">
            تُضغط الصور تلقائيًا لتبقى خفيفة. إن لم تُرفع صور، تُعرض رسمة توضيحية افتراضية.
          </p>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">فيديو المنتج (اختياري)</label>
          <div className="flex gap-2 mb-2">
            <button
              type="button"
              onClick={() => setVideoMode("url")}
              className={`text-xs px-3 py-1.5 rounded-full ${videoMode === "url" ? "bg-[var(--terracotta)] text-white" : "bg-[var(--cream)]"}`}
            >
              رابط فيديو
            </button>
            <button
              type="button"
              onClick={() => setVideoMode("upload")}
              className={`text-xs px-3 py-1.5 rounded-full ${videoMode === "upload" ? "bg-[var(--terracotta)] text-white" : "bg-[var(--cream)]"}`}
            >
              رفع ملف
            </button>
          </div>
          {videoMode === "url" ? (
            <input
              value={videoUrl.startsWith("data:") ? "" : videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://example.com/video.mp4"
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
          ) : (
            <input
              type="file"
              accept="video/*"
              onChange={(e) => handleVideoUpload(e.target.files?.[0] || null)}
              className="w-full text-sm"
            />
          )}
          {videoUrl && (
            <div className="mt-2 flex items-center gap-2">
              <video src={videoUrl} className="w-28 h-16 rounded-lg object-cover border border-[var(--line)]" muted />
              <button type="button" onClick={() => setVideoUrl("")} className="text-xs text-[var(--terracotta)]">
                إزالة الفيديو
              </button>
            </div>
          )}
          {mediaError && <p className="text-xs text-red-600 mt-2">{mediaError}</p>}
        </div>
      </div>

      <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-5 h-fit">
        <div>
          <label className="text-sm font-medium mb-2 block">شكل المنتج (رسمة توضيحية)</label>
          <div className="grid grid-cols-3 gap-2">
            {IMAGE_KEYS.map((k) => (
              <button
                type="button"
                key={k.key}
                onClick={() => setImageKey(k.key)}
                className={`border rounded-xl p-2 flex flex-col items-center gap-1 ${
                  imageKey === k.key ? "border-[var(--terracotta)] bg-[var(--cream)]" : "border-[var(--line)]"
                }`}
              >
                <ProductArt imageKey={k.key} color={colors[0]?.hex} className="w-10 h-9" />
                <span className="text-xs">{k.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[var(--terracotta)] text-white py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {saving && <Loader2 className="animate-spin" size={18} />}
          {product ? "حفظ التعديلات" : "إضافة المنتج"}
        </button>
      </div>
    </form>
  );
}
