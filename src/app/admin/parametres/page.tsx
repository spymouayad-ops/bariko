"use client";

import { useState, useEffect, useRef } from "react";
import { Upload, Loader2, Check } from "lucide-react";

type Settings = {
  siteName: string;
  heroVideoUrl: string;
  heroVideoType: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  whatsappNumber: string;
  phoneNumber: string;
  address: string;
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    siteName: "",
    heroVideoUrl: "",
    heroVideoType: "url",
    facebookUrl: "",
    instagramUrl: "",
    tiktokUrl: "",
    whatsappNumber: "",
    phoneNumber: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then(setSettings)
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (field: keyof Settings, value: string) => {
    setSettings((s) => ({ ...s, [field]: value }));
  };

  const handleVideoUpload = async (file: File | null) => {
    if (!file) return;
    setUploadingVideo(true);
    setUploadError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setUploadError(data.error || "فشل رفع الفيديو");
        return;
      }
      setSettings((s) => ({ ...s, heroVideoUrl: data.url, heroVideoType: "upload" }));
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-white/40">جارٍ التحميل...</p>;

  return (
    <div className="max-w-2xl">
      <h1 className="font-display italic text-3xl mb-8">إعدادات الموقع</h1>

      <div className="bg-[#1A1815] rounded-2xl border border-white/5 p-6 space-y-6">
        <div>
          <label className="text-sm text-white/60 mb-2 block">اسم المتجر</label>
          <input
            value={settings.siteName}
            onChange={(e) => handleChange("siteName", e.target.value)}
            className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
          />
        </div>

        <div>
          <label className="text-sm text-white/60 mb-2 block">
            فيديو خلفية الصفحة الرئيسية
          </label>
          <div className="flex items-center gap-3 mb-2">
            <input
              value={settings.heroVideoUrl}
              onChange={(e) => handleChange("heroVideoUrl", e.target.value)}
              placeholder="https://... رابط فيديو مباشر (mp4)"
              dir="ltr"
              className="flex-1 bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] text-sm"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingVideo}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-3 rounded-xl text-sm whitespace-nowrap disabled:opacity-50"
            >
              {uploadingVideo ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Upload size={16} />
              )}
              رفع فيديو
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={(e) => handleVideoUpload(e.target.files?.[0] || null)}
              className="hidden"
            />
          </div>
          {uploadError && <p className="text-red-400 text-xs">{uploadError}</p>}
          {settings.heroVideoUrl && (
            <video
              src={settings.heroVideoUrl}
              className="w-full max-w-xs rounded-xl mt-2"
              muted
              autoPlay
              loop
            />
          )}
        </div>

        <div className="border-t border-white/5 pt-6">
          <h3 className="font-bold mb-4 text-sm text-white/70">معلومات الاتصال</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-2 block">رقم الهاتف</label>
              <input
                value={settings.phoneNumber}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                dir="ltr"
                className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
                placeholder="0555 12 34 56"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">العنوان</label>
              <input
                value={settings.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6">
          <h3 className="font-bold mb-4 text-sm text-white/70">الشبكات الاجتماعية</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-2 block">فيسبوك</label>
              <input
                value={settings.facebookUrl}
                onChange={(e) => handleChange("facebookUrl", e.target.value)}
                dir="ltr"
                placeholder="https://facebook.com/..."
                className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] text-sm"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">إنستغرام</label>
              <input
                value={settings.instagramUrl}
                onChange={(e) => handleChange("instagramUrl", e.target.value)}
                dir="ltr"
                placeholder="https://instagram.com/..."
                className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] text-sm"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">تيك توك</label>
              <input
                value={settings.tiktokUrl}
                onChange={(e) => handleChange("tiktokUrl", e.target.value)}
                dir="ltr"
                placeholder="https://tiktok.com/@..."
                className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] text-sm"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">
                واتساب (مع رمز الدولة بدون +)
              </label>
              <input
                value={settings.whatsappNumber}
                onChange={(e) => handleChange("whatsappNumber", e.target.value)}
                dir="ltr"
                placeholder="213555123456"
                className="w-full bg-[#0F0E0C] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876] text-sm"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full flex items-center justify-center gap-2 bg-[#C9A876] text-[#1A1815] font-bold py-3.5 rounded-xl hover:bg-[#E8DCC8] transition-colors disabled:opacity-50"
        >
          {saved ? (
            <>
              <Check size={18} /> تم الحفظ
            </>
          ) : saving ? (
            "جارٍ الحفظ..."
          ) : (
            "حفظ الإعدادات"
          )}
        </button>
      </div>
    </div>
  );
}
