"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User, Loader2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "خطأ في تسجيل الدخول");
        return;
      }
      router.push("/admin/dashboard");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--walnut)] px-5" dir="rtl">
      <form
        onSubmit={handleSubmit}
        className="bg-[var(--paper)] w-full max-w-sm rounded-2xl p-8 shadow-2xl space-y-5"
      >
        <div className="text-center mb-2">
          <h1 className="font-display text-3xl text-[var(--walnut)]">لوحة التحكم</h1>
          <p className="text-sm text-[var(--walnut-soft)] mt-1">سجّل الدخول لإدارة المتجر</p>
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">اسم المستخدم</label>
          <div className="flex items-center gap-2 bg-white border border-[var(--line)] rounded-lg px-3">
            <User size={16} className="text-[var(--walnut-soft)]" />
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full py-2.5 outline-none text-sm bg-transparent"
              autoFocus
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-1.5 block">كلمة المرور</label>
          <div className="flex items-center gap-2 bg-white border border-[var(--line)] rounded-lg px-3">
            <Lock size={16} className="text-[var(--walnut-soft)]" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-2.5 outline-none text-sm bg-transparent"
            />
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--terracotta)] text-white py-3 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors disabled:opacity-60 flex items-center justify-center gap-2 focus-ring"
        >
          {loading && <Loader2 className="animate-spin" size={18} />}
          تسجيل الدخول
        </button>

        <p className="text-xs text-center text-[var(--walnut-soft)]">
          بيانات تجريبية: admin / admin123
        </p>
      </form>
    </div>
  );
}
