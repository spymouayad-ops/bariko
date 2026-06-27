"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { X, Upload, Plus, Loader2 } from "lucide-react";

type MediaItem = { type: "image" | "video"; url: string };
type ColorOption = { name: string; hex: string };

type Category = { id: string; name: string };

export type ProductFormData = {
  id?: string;
  name: string;
  description: string;
  price: string;
  weightKg: string;
  media: MediaItem[];
  colors: ColorOption[];
  categoryId: string;
  inStock: boolean;
  featured: boolean;
};

const PRESET_COLORS = [
  { name: "أبيض", hex: "#FAFAF8" },
  { name: "أسود", hex: "#1A1815" },
  { name: "بني خشبي", hex: "#8B6F47" },
  { name: "بيج", hex: "#E8DCC8" },
  { name: "رمادي", hex: "#8A8A85" },
  { name: "كحلي", hex: "#2C3E50" },
];

export default function ProductForm({
  initialData,
  categories,
  onSubmit,
  onCancel,
  submitting,
}: {
  initialData?: ProductFormData;
  categories: Category[];
  onSubmit: (data: ProductFormData) => void;
  onCancel: () => void;
  submitting: boolean;
}) {
  const [form, setForm] = useState<ProductFormData>(
    initialData || {
      name: "",
      description: "",
      price: "",
      weightKg: "1",
      media: [],
      colors: [],
      categoryId: categories[0]?.id || "",
      inStock: true,
      featured: false,
    }
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [customColorName, setCustomColorName] = useState("");
  const [customColorHex, setCustomColorHex] = useState("#C9A876");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setUploadError("");

    const uploaded: MediaItem[] = [];
    for (const file of Array.from(files)) {
      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          setUploadError(data.error || "فشل رفع أحد الملفات");
          continue;
        }
        uploaded.push({ type: data.type, url: data.url });
      } catch {
        setUploadError("تعذر رفع الملف، تحقق من الاتصال");
      }
    }

    setForm((f) => ({ ...f, media: [...f.media, ...uploaded] }));
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeMedia = (idx: number) => {
    setForm((f) => ({ ...f, media: f.media.filter((_, i) => i !== idx) }));
  };

  const toggleColor = (color: ColorOption) => {
    setForm((f) => {
      const exists = f.colors.find((c) => c.name === color.name);
      if (exists) {
        return { ...f, colors: f.colors.filter((c) => c.name !== color.name) };
      }
      return { ...f, colors: [...f.colors, color] };
    });
  };

  const addCustomColor = () => {
    if (!customColorName.trim()) return;
    setForm((f) => ({
      ...f,
      colors: [...f.colors, { name: customColorName.trim(), hex: customColorHex }],
    }));
    setCustomColorName("");
  };

  const removeColor = (name: string) => {
    setForm((f) => ({ ...f, colors: f.colors.filter((c) => c.name !== name) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-white/60 mb-2 block">اسم المنتج</label>
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
            className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
            placeholder="مثال: سرير خشبي مزدوج"
          />
        </div>
        <div>
          <label className="text-sm text-white/60 mb-2 block">الفئة</label>
          <select
            value={form.categoryId}
            onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
            required
            className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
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
        <label className="text-sm text-white/60 mb-2 block">الوصف</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
          rows={3}
          className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] resize-none"
          placeholder="وصف المنتج، الخامات المستخدمة، الأبعاد..."
        />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="text-sm text-white/60 mb-2 block">السعر (دج)</label>
          <input
            value={form.price}
            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
            type="number"
            min="0"
            step="1"
            required
            className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
            placeholder="0"
          />
        </div>
        <div>
          <label className="text-sm text-white/60 mb-2 block">
            الوزن (كغ) — يدخل في حساب التوصيل
          </label>
          <input
            value={form.weightKg}
            onChange={(e) => setForm((f) => ({ ...f, weightKg: e.target.value }))}
            type="number"
            min="0.1"
            step="0.1"
            required
            className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
            placeholder="1"
          />
        </div>
      </div>

      {/* Media upload */}
      <div>
        <label className="text-sm text-white/60 mb-2 block">
          الصور والفيديو (يمكن رفع أكثر من ملف، أي صيغة صور أو فيديو)
        </label>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-3">
          {form.media.map((m, i) => (
            <div
              key={i}
              className="relative aspect-square rounded-xl overflow-hidden bg-[#0F0E0C] border border-white/10 group"
            >
              {m.type === "video" ? (
                <video src={m.url} className="w-full h-full object-cover" muted />
              ) : (
                <Image src={m.url} alt="" fill className="object-cover" sizes="150px" />
              )}
              {m.type === "video" && (
                <span className="absolute top-1.5 start-1.5 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
                  فيديو
                </span>
              )}
              <button
                type="button"
                onClick={() => removeMedia(i)}
                className="absolute top-1.5 end-1.5 bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="aspect-square rounded-xl border-2 border-dashed border-white/15 flex flex-col items-center justify-center gap-1.5 text-white/40 hover:text-[#C9A876] hover:border-[#C9A876]/40 transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                <Upload size={20} />
                <span className="text-[11px]">إضافة</span>
              </>
            )}
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          onChange={(e) => handleFilesSelected(e.target.files)}
          className="hidden"
        />

        {uploadError && (
          <p className="text-red-400 text-xs mt-1">{uploadError}</p>
        )}
        <p className="text-white/30 text-xs mt-1">
          الصيغ المدعومة: JPG, PNG, WEBP, GIF, MP4, MOV وغيرها. الحد الأقصى: 15 ميغا للصورة و100 ميغا للفيديو.
        </p>
      </div>

      {/* Colors */}
      <div>
        <label className="text-sm text-white/60 mb-2 block">ألوان المنتج المتوفرة</label>
        <div className="flex items-center gap-2 flex-wrap mb-3">
          {PRESET_COLORS.map((c) => {
            const active = form.colors.some((sc) => sc.name === c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleColor(c)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs border transition-colors ${
                  active
                    ? "border-[#C9A876] bg-[#C9A876]/10 text-[#C9A876]"
                    : "border-white/10 text-white/60 hover:border-white/30"
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/20"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>

        {form.colors.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {form.colors.map((c) => (
              <span
                key={c.name}
                className="flex items-center gap-1.5 bg-[#0F0E0C] border border-white/10 rounded-full px-3 py-1.5 text-xs"
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
                <button type="button" onClick={() => removeColor(c.name)}>
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            type="color"
            value={customColorHex}
            onChange={(e) => setCustomColorHex(e.target.value)}
            className="w-9 h-9 rounded-lg border border-white/10 bg-transparent cursor-pointer"
          />
          <input
            value={customColorName}
            onChange={(e) => setCustomColorName(e.target.value)}
            placeholder="اسم لون مخصص..."
            className="flex-1 bg-[#0F0E0C] border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#C9A876]"
          />
          <button
            type="button"
            onClick={addCustomColor}
            className="p-2.5 bg-white/5 rounded-xl hover:bg-white/10"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(e) => setForm((f) => ({ ...f, inStock: e.target.checked }))}
            className="w-4 h-4 accent-[#C9A876]"
          />
          متوفر في المخزون
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
            className="w-4 h-4 accent-[#C9A876]"
          />
          منتج مميز
        </label>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting || uploading}
          className="flex-1 bg-[#C9A876] text-[#1A1815] font-bold py-3.5 rounded-xl hover:bg-[#E8DCC8] transition-colors disabled:opacity-50"
        >
          {submitting ? "جارٍ الحفظ..." : initialData?.id ? "حفظ التعديلات" : "إضافة المنتج"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3.5 rounded-xl border border-white/10 text-white/60 hover:bg-white/5"
        >
          إلغاء
        </button>
      </div>
    </form>
  );
}
