"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import ProductCard, { ProductCardData } from "@/components/ProductCard";
import { Search, X } from "lucide-react";

type Category = {
  id: string;
  name: string;
  slug: string;
};

function ProductsGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<ProductCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const activeCategory = searchParams.get("category") || "all";

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory !== "all") params.set("category", activeCategory);
    if (search) params.set("search", search);

    try {
      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, search]);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- جلب بيانات غير متزامن عند تغيّر الفلاتر، وهو نمط مقصود وصحيح
    fetchProducts();
  }, [fetchProducts]);

  const setCategory = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") params.delete("category");
    else params.set("category", slug);
    router.push(`/fuyat?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (search) params.set("search", search);
    else params.delete("search");
    router.push(`/fuyat?${params.toString()}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-12 md:py-16">
      <div className="text-center mb-10">
        <span className="font-ar text-bariko-wood-deep text-sm tracking-[0.25em]">
          تشكيلتنا الكاملة
        </span>
        <h1 className="font-display italic text-4xl md:text-5xl mt-3 text-bariko-black">
          الفئات والمنتجات
        </h1>
      </div>

      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="max-w-md mx-auto mb-10">
        <div className="flex items-center gap-3 bg-bariko-cream rounded-full px-5 py-3.5">
          <Search size={18} className="text-bariko-wood-deep shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث عن منتج..."
            className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-bariko-black-soft/50"
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                const params = new URLSearchParams(searchParams.toString());
                params.delete("search");
                router.push(`/fuyat?${params.toString()}`);
              }}
            >
              <X size={16} className="text-bariko-black-soft" />
            </button>
          )}
        </div>
      </form>

      {/* Category filters */}
      <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
        <button
          onClick={() => setCategory("all")}
          className={`px-5 py-2.5 rounded-full text-sm font-ar font-bold transition-colors ${
            activeCategory === "all"
              ? "bg-bariko-black text-bariko-white"
              : "bg-bariko-cream text-bariko-black-soft hover:bg-bariko-wood-light"
          }`}
        >
          الكل
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.slug)}
            className={`px-5 py-2.5 rounded-full text-sm font-ar font-bold transition-colors ${
              activeCategory === cat.slug
                ? "bg-bariko-black text-bariko-white"
                : "bg-bariko-cream text-bariko-black-soft hover:bg-bariko-wood-light"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Products grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] rounded-2xl skeleton" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-bariko-black-soft text-lg">
            لم نجد أي منتجات مطابقة لبحثك.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPageClient() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-bariko-black-soft">جارٍ التحميل...</div>}>
      <ProductsGrid />
    </Suspense>
  );
}
