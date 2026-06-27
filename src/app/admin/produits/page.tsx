"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, X } from "lucide-react";
import ProductForm, { ProductFormData } from "@/components/admin/ProductForm";
import { formatDZD } from "@/lib/delivery";

type MediaItem = { type: "image" | "video"; url: string };

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  weightKg: number;
  media: string;
  colors: string;
  categoryId: string;
  category: { id: string; name: string };
  inStock: boolean;
  featured: boolean;
};

type Category = { id: string; name: string };

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        fetch("/api/admin/products"),
        fetch("/api/admin/categories"),
      ]);
      setProducts(await pRes.json());
      setCategories(await cRes.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- جلب بيانات أولي عند تركيب الصفحة
    fetchData();
  }, [fetchData]);

  const getFirstImage = (mediaJson: string): string | null => {
    try {
      const media: MediaItem[] = JSON.parse(mediaJson);
      return media.find((m) => m.type === "image")?.url || null;
    } catch {
      return null;
    }
  };

  const openAddForm = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const openEditForm = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleSubmit = async (data: ProductFormData) => {
    setSubmitting(true);
    try {
      const url = data.id ? `/api/admin/products/${data.id}` : "/api/admin/products";
      const method = data.id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setShowForm(false);
        fetchData();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts((p) => p.filter((prod) => prod.id !== id));
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display italic text-3xl">المنتجات</h1>
        <button
          onClick={openAddForm}
          className="flex items-center gap-2 bg-[#C9A876] text-[#1A1815] font-bold px-5 py-2.5 rounded-full hover:bg-[#E8DCC8] transition-colors"
        >
          <Plus size={18} />
          إضافة منتج
        </button>
      </div>

      {loading ? (
        <p className="text-white/40">جارٍ التحميل...</p>
      ) : products.length === 0 ? (
        <div className="bg-[#1A1815] rounded-2xl p-10 text-center text-white/40 border border-white/5">
          لا توجد منتجات بعد. أضف أول منتج لمتجرك.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => {
            const image = getFirstImage(product.media);
            return (
              <div
                key={product.id}
                className="bg-[#1A1815] rounded-2xl border border-white/5 overflow-hidden"
              >
                <div className="relative aspect-[4/3] bg-[#0F0E0C]">
                  {image ? (
                    <Image src={image} alt={product.name} fill className="object-cover" sizes="300px" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/20 text-sm">
                      لا توجد صورة
                    </div>
                  )}
                  {!product.inStock && (
                    <span className="absolute top-2 start-2 bg-red-900/80 text-red-200 text-[11px] px-2 py-1 rounded-full">
                      غير متوفر
                    </span>
                  )}
                  {product.featured && (
                    <span className="absolute top-2 end-2 bg-[#C9A876]/90 text-[#1A1815] text-[11px] px-2 py-1 rounded-full font-bold">
                      مميز
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#C9A876]">{product.category.name}</p>
                  <h3 className="font-bold mt-1 truncate">{product.name}</h3>
                  <p className="text-white/50 text-sm mt-1">
                    {formatDZD(product.price)} · {product.weightKg} كغ
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <button
                      onClick={() => openEditForm(product)}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-white/5 hover:bg-white/10 rounded-lg py-2 text-sm"
                    >
                      <Pencil size={14} />
                      تعديل
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      disabled={deletingId === product.id}
                      className="flex-1 flex items-center justify-center gap-1.5 bg-red-950/40 hover:bg-red-950/70 text-red-300 rounded-lg py-2 text-sm disabled:opacity-50"
                    >
                      <Trash2 size={14} />
                      {deletingId === product.id ? "جارٍ الحذف..." : "حذف"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-[#1A1815] rounded-2xl border border-white/10 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 sticky top-0 bg-[#1A1815]">
              <h2 className="font-bold text-lg">
                {editingProduct ? "تعديل المنتج" : "إضافة منتج جديد"}
              </h2>
              <button onClick={() => setShowForm(false)}>
                <X size={20} className="text-white/50 hover:text-white" />
              </button>
            </div>
            <div className="p-6">
              <ProductForm
                categories={categories}
                submitting={submitting}
                onCancel={() => setShowForm(false)}
                onSubmit={handleSubmit}
                initialData={
                  editingProduct
                    ? {
                        id: editingProduct.id,
                        name: editingProduct.name,
                        description: editingProduct.description,
                        price: String(editingProduct.price),
                        weightKg: String(editingProduct.weightKg),
                        media: JSON.parse(editingProduct.media || "[]"),
                        colors: JSON.parse(editingProduct.colors || "[]"),
                        categoryId: editingProduct.categoryId,
                        inStock: editingProduct.inStock,
                        featured: editingProduct.featured,
                      }
                    : undefined
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
