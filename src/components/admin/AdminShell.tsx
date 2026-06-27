"use client";

import { useState, useEffect, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FolderTree,
  Settings,
  Truck,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin/dashboard", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/produits", label: "المنتجات", icon: Package },
  { href: "/admin/commandes", label: "الطلبيات", icon: ShoppingCart },
  { href: "/admin/categories", label: "الفئات", icon: FolderTree },
  { href: "/admin/livraison", label: "أسعار التوصيل", icon: Truck },
  { href: "/admin/parametres", label: "إعدادات الموقع", icon: Settings },
];

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [username, setUsername] = useState("");

  const isLoginPage = pathname === "/admin" || pathname === "/admin/login";

  useEffect(() => {
    fetch("/api/admin/me")
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          setAuthenticated(true);
          setUsername(data.username);
          if (isLoginPage) router.replace("/admin/dashboard");
        } else {
          setAuthenticated(false);
          if (!isLoginPage) router.replace("/admin");
        }
      })
      .catch(() => {
        setAuthenticated(false);
        if (!isLoginPage) router.replace("/admin");
      })
      .finally(() => setAuthChecked(true));
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin");
  };

  if (isLoginPage) {
    return <div dir="rtl">{children}</div>;
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0E0C]" dir="rtl">
        <span className="text-white/40 text-sm">جارٍ التحقق من الجلسة...</span>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F0E0C]" dir="rtl">
        <span className="text-white/40 text-sm">إعادة التوجيه لتسجيل الدخول...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-[#0F0E0C] text-[#EAE6DD]" dir="rtl">
      {/* Mobile toggle */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="md:hidden fixed top-4 start-4 z-40 p-2.5 bg-[#1A1815] rounded-lg"
      >
        <Menu size={20} />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 start-0 z-50 w-72 bg-[#1A1815] border-e border-white/5 flex flex-col transition-transform ${
          sidebarOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-7">
          <div>
            <span className="font-display italic text-2xl text-[#C9A876]">Bariko</span>
            <p className="text-xs text-white/40 mt-0.5">لوحة التحكم</p>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                  active
                    ? "bg-[#C9A876] text-[#1A1815]"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-6 border-t border-white/5">
          <div className="px-4 py-2 text-xs text-white/40">
            متصل كـ: <span className="text-white/70">{username}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold text-white/70 hover:bg-white/5 hover:text-red-400 transition-colors"
          >
            <LogOut size={18} />
            تسجيل الخروج
          </button>
          <Link
            href="/"
            className="block mt-1 px-4 py-2 text-xs text-white/40 hover:text-white/60"
          >
            ← العودة إلى الموقع
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <main className="p-5 md:p-10 max-w-6xl mx-auto">{children}</main>
      </div>
    </div>
  );
}
