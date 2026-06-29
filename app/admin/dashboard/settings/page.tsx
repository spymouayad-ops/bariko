"use client";

import { useEffect, useState } from "react";
import { Save, Loader2 } from "lucide-react";

export default function SettingsPage() {
  const [form, setForm] = useState({
    siteName: "",
    tagline: "",
    heroVideoUrl: "",
    phone: "",
    address: "",
    facebook: "",
    instagram: "",
    tiktok: "",
    whatsapp: "",
    adminUser: "",
  });
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setForm((prev) => ({ ...prev, ...data }));
        setLoading(false);
      });
  }, []);

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, newPassword: newPassword || undefined }),
      });
      setNewPassword("");
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-[var(--walnut-soft)]">جاري التحميل...</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl mb-1">إعدادات الموقع</h1>
      <p className="text-[var(--walnut-soft)] mb-8">
        أي تغيير هنا ينعكس مباشرة على الموقع العام
      </p>

      <form onSubmit={handleSave} className="space-y-6">
        <section className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl mb-1">الهوية العامة</h2>
          <div>
            <label className="text-sm font-medium mb-1.5 block">اسم الموقع</label>
            <input
              value={form.siteName}
              onChange={(e) => set("siteName", e.target.value)}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">الوصف المختصر (Tagline)</label>
            <textarea
              value={form.tagline}
              onChange={(e) => set("tagline", e.target.value)}
              rows={2}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">فيديو خلفية الواجهة الرئيسية</label>
            <input
              type="file"
              accept="video/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = () => set("heroVideoUrl", reader.result as string);
                reader.readAsDataURL(file);
              }}
              className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring file:ml-3 file:px-3 file:py-1.5 file:rounded-full file:border-0 file:bg-[var(--terracotta)] file:text-white file:text-xs"
            />
            {form.heroVideoUrl && (
              <div className="mt-3 flex items-center gap-3">
                <video src={form.heroVideoUrl} muted className="w-32 h-20 rounded-lg object-cover border border-[var(--line)]" />
                <button
                  type="button"
                  onClick={() => set("heroVideoUrl", "")}
                  className="text-xs text-[var(--terracotta)] hover:underline"
                >
                  حذف الفيديو
                </button>
              </div>
            )}
            <p className="text-xs text-[var(--walnut-soft)] mt-1.5">
              يُفضّل أن يكون حجم الفيديو صغيرًا (أقل من 5 ميغابايت) لضمان سرعة تحميل الموقع. اتركه فارغًا لاستخدام خلفية بدون فيديو.
            </p>
          </div>
        </section>

        <section className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl mb-1">معلومات التواصل</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">رقم الهاتف</label>
              <input
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">العنوان</label>
              <input
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">فيسبوك</label>
              <input
                value={form.facebook}
                onChange={(e) => set("facebook", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">انستغرام</label>
              <input
                value={form.instagram}
                onChange={(e) => set("instagram", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">تيك توك</label>
              <input
                value={form.tiktok}
                onChange={(e) => set("tiktok", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">واتساب (رابط wa.me)</label>
              <input
                value={form.whatsapp}
                onChange={(e) => set("whatsapp", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
          </div>
        </section>

        <section className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl mb-1">بيانات الدخول للوحة التحكم</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">اسم المستخدم</label>
              <input
                value={form.adminUser}
                onChange={(e) => set("adminUser", e.target.value)}
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">كلمة مرور جديدة (اختياري)</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="اتركها فارغة للحفاظ على القديمة"
                className="w-full bg-white border border-[var(--line)] rounded-lg px-3 py-2.5 text-sm outline-none focus-ring"
              />
            </div>
          </div>
        </section>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-[var(--terracotta)] text-white px-6 py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors disabled:opacity-60"
        >
          {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
          {saved ? "تم الحفظ ✓" : "حفظ الإعدادات"}
        </button>
      </form>
    </div>
  );
}
