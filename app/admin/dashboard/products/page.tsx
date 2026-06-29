"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import ProductArt from "@/components/ProductArt";
import type { Product, Category } from "@/lib/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    const [p, c] = await Promise.all([
      fetch("/api/products").then((r) => r.json()),
      fetch("/api/categories").then((r) => r.json()),
    ]);
    setProducts(p);
    setCategories(c);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm("هل تريد حذف هذا المنتج؟")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    load();
  }

  const categoryName = (id: string) => categories.find((c) => c.id === id)?.name || "—";

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl mb-1">المنتجات</h1>
          <p className="text-[var(--walnut-soft)]">إدارة منتجات المتجر</p>
        </div>
        <Link
          href="/admin/dashboard/products/new"
          className="flex items-center gap-2 bg-[var(--terracotta)] text-white px-5 py-2.5 rounded-full hover:bg-[var(--terracotta-deep)] transition-colors"
        >
          <Plus size={18} />
          إضافة منتج
        </Link>
      </div>

      {loading ? (
        <p className="text-[var(--walnut-soft)]">جاري التحميل...</p>
      ) : products.length === 0 ? (
        <p className="text-[var(--walnut-soft)]">لا توجد منتجات بعد. أضف أول منتج.</p>
      ) : (
        <div className="bg-[var(--paper)] border border-[var(--line)] rounded-2xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[var(--cream-deep)] text-right">
              <tr>
                <th className="p-3"></th>
                <th className="p-3">الاسم</th>
                <th className="p-3">الفئة</th>
                <th className="p-3">السعر</th>
                <th className="p-3">الوزن</th>
                <th className="p-3"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-t border-[var(--line)]">
                  <td className="p-3 w-16">
                    <div className="w-12 h-12 bg-[var(--cream-deep)] rounded-lg flex items-center justify-center overflow-hidden">
                      {p.images?.[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <ProductArt imageKey={p.imageKey} color={p.colors[0]?.hex} className="w-9 h-9" />
                      )}
                    </div>
                  </td>
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3 text-[var(--walnut-soft)]">{categoryName(p.categoryId)}</td>
                  <td className="p-3">{p.price.toLocaleString("ar-DZ")} دج</td>
                  <td className="p-3">{p.weight} kg</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2 justify-end">
                      <Link
                        href={`/admin/dashboard/products/${p.id}`}
                        className="p-2 rounded-lg hover:bg-[var(--cream)] text-[var(--sage)]"
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="p-2 rounded-lg hover:bg-[var(--cream)] text-[var(--terracotta)]"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
