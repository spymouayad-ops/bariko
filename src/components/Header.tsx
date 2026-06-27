"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Header({ siteName }: { siteName: string }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const { totalItems, setCartOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/fuyat?search=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  };

  const navLinks = [
    { href: "/", label: "الصفحة الرئيسية" },
    { href: "/fuyat", label: "الفئات" },
    { href: "/#contact", label: "اتصل بنا" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-bariko-white/95 backdrop-blur-md shadow-[0_1px_0_0_var(--bariko-line)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-[72px] items-center justify-between">
          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden p-2 -ms-2 text-bariko-black"
            aria-label="فتح القائمة"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl md:text-3xl tracking-wide text-bariko-black italic"
          >
            {siteName}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10 font-ar text-[15px]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-bariko-black-soft hover:text-bariko-black transition-colors after:absolute after:bottom-[-6px] after:right-0 after:h-[1px] after:w-0 after:bg-bariko-wood-deep after:transition-all hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            <button
              onClick={() => setSearchOpen((s) => !s)}
              className="p-2.5 text-bariko-black-soft hover:text-bariko-black transition-colors"
              aria-label="بحث"
            >
              <Search size={20} />
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 text-bariko-black-soft hover:text-bariko-black transition-colors"
              aria-label="سلة المشتريات"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -end-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-bariko-black px-1 text-[10px] font-bold text-bariko-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Search bar expand */}
        {searchOpen && (
          <form
            onSubmit={handleSearch}
            className="animate-fade-up border-t border-bariko-line py-4"
          >
            <div className="flex items-center gap-3">
              <Search size={18} className="text-bariko-wood-deep" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="text"
                placeholder="ابحث عن أثاث، أسرّة، طاولات..."
                className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-bariko-black-soft/50"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-bariko-black-soft hover:text-bariko-black"
              >
                <X size={18} />
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-bariko-black/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 start-0 w-[78%] max-w-xs bg-bariko-white p-6 animate-fade-up shadow-xl">
            <div className="flex items-center justify-between mb-10">
              <span className="font-display text-xl italic">{siteName}</span>
              <button onClick={() => setMenuOpen(false)} aria-label="إغلاق">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col gap-6 font-ar text-lg">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-bariko-black-soft hover:text-bariko-black"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
