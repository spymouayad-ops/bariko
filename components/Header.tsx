"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import type { Category } from "@/lib/types";

export default function Header({ siteName }: { siteName: string }) {
  const [open, setOpen] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => {});
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-[var(--paper)]/95 backdrop-blur border-b border-[var(--line)]">
      <div className="max-w-6xl mx-auto px-5 py-3.5 flex items-center gap-4">
        <Link href="/" className="font-display text-2xl md:text-3xl tracking-tight text-[var(--walnut)] shrink-0">
          {siteName}
        </Link>

        <nav className="hidden md:flex items-center gap-6 mx-auto text-[15px]">
          <Link href="/" className="hover:text-[var(--terracotta)] transition-colors focus-ring rounded">
            الصفحة الرئيسية
          </Link>
          <div className="relative group">
            <button className="hover:text-[var(--terracotta)] transition-colors focus-ring rounded">
              الفئات
            </button>
            <div className="absolute right-0 top-full pt-2 hidden group-hover:block group-focus-within:block">
              <div className="bg-white border border-[var(--line)] rounded-xl shadow-lg p-2 min-w-[180px] flex flex-col">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/category/${c.slug}`}
                    className="px-3 py-2 rounded-lg hover:bg-[var(--cream)] text-sm"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link href="/contact" className="hover:text-[var(--terracotta)] transition-colors focus-ring rounded">
            اتصل بنا
          </Link>
        </nav>

        <form onSubmit={handleSearch} className="hidden md:flex items-center bg-[var(--cream)] rounded-full px-4 py-2 gap-2 border border-[var(--line)] w-64 focus-within:ring-2 focus-within:ring-[var(--terracotta)]/40">
          <Search size={16} className="text-[var(--walnut-soft)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن منتج..."
            className="bg-transparent outline-none text-sm w-full placeholder:text-[var(--walnut-soft)]"
          />
        </form>

        <button
          className="md:hidden mr-auto focus-ring rounded"
          onClick={() => setOpen((v) => !v)}
          aria-label="فتح القائمة"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-5 pb-4 flex flex-col gap-3 animate-fade-up">
          <form onSubmit={handleSearch} className="flex items-center bg-[var(--cream)] rounded-full px-4 py-2 gap-2 border border-[var(--line)]">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن منتج..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </form>
          <Link href="/" onClick={() => setOpen(false)} className="py-1.5">الصفحة الرئيسية</Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/category/${c.slug}`} onClick={() => setOpen(false)} className="py-1.5 pr-2 text-[var(--walnut-soft)]">
              {c.name}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="py-1.5">اتصل بنا</Link>
        </div>
      )}
    </header>
  );
}
