"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
  Truck,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const links = [
  { href: "/admin/dashboard", label: "الإحصائيات", icon: LayoutDashboard },
  { href: "/admin/dashboard/products", label: "المنتجات", icon: Package },
  { href: "/admin/dashboard/categories", label: "الفئات", icon: Tags },
  { href: "/admin/dashboard/orders", label: "الطلبيات", icon: ClipboardList },
  { href: "/admin/dashboard/delivery", label: "أسعار التوصيل", icon: Truck },
  { href: "/admin/dashboard/settings", label: "إعدادات الموقع", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin");
  }

  return (
    <>
      <div className="md:hidden sticky top-0 z-40 bg-[var(--walnut)] text-[var(--cream)] flex items-center justify-between px-4 py-3">
        <h2 className="font-display text-xl">لوحة التحكم</h2>
        <button onClick={() => setOpen((v) => !v)} aria-label="فتح القائمة">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <aside
        className={`bg-[var(--walnut)] text-[var(--cream)] flex flex-col p-5 shrink-0
        md:w-64 md:min-h-screen md:static md:translate-x-0
        fixed inset-y-0 right-0 w-64 z-50 transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"} md:flex`}
      >
        <h2 className="font-display text-2xl mb-8 px-2 hidden md:block">لوحة التحكم</h2>
        <nav className="flex flex-col gap-1 flex-1 overflow-y-auto">
          {links.map((l) => {
            const Icon = l.icon;
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  active ? "bg-[var(--terracotta)] text-white" : "hover:bg-white/10"
                }`}
              >
                <Icon size={17} />
                {l.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-white/10 transition-colors mt-4"
        >
          <LogOut size={17} />
          تسجيل الخروج
        </button>
        <Link href="/" className="text-xs text-[var(--gold)] mt-4 px-3 hover:underline">
          ← عرض الموقع
        </Link>
      </aside>

      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}
