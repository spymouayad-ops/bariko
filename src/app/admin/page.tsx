"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "فشل تسجيل الدخول");
        setLoading(false);
        return;
      }

      router.push("/admin/dashboard");
    } catch {
      setError("تعذر الاتصال بالخادم");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F0E0C] px-5">
      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="font-display italic text-4xl text-[#C9A876]">Bariko</h1>
          <p className="text-white/40 text-sm mt-2">لوحة تحكم المتجر</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#1A1815] rounded-2xl p-8 space-y-5 border border-white/5"
        >
          <div>
            <label className="text-sm text-white/60 mb-2 block">
              اسم المستخدم
            </label>
            <div className="flex items-center gap-3 bg-[#0F0E0C] rounded-xl px-4 py-3.5 border border-white/10 focus-within:border-[#C9A876]">
              <User size={18} className="text-white/40" />
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 bg-transparent outline-none text-white"
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-white/60 mb-2 block">
              كلمة المرور
            </label>
            <div className="flex items-center gap-3 bg-[#0F0E0C] rounded-xl px-4 py-3.5 border border-white/10 focus-within:border-[#C9A876]">
              <Lock size={18} className="text-white/40" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                className="flex-1 bg-transparent outline-none text-white"
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-950/40 text-red-400 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A876] text-[#1A1815] font-bold py-3.5 rounded-xl hover:bg-[#E8DCC8] transition-colors disabled:opacity-50"
          >
            {loading ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول"}
          </button>
        </form>
      </div>
    </div>
  );
}
