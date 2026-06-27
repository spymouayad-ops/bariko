"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

type Category = {
  id: string;
  name: string;
  slug: string;
  _count: { products: number };
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState("");

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories");
      setCategories(await res.json());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- جلب بيانات أولي عند تركيب الصفحة
    fetchCategories();
  }, [fetchCategories]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setAdding(true);
    setError("");
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "فشل إضافة الفئة");
        return;
      }
      setNewName("");
      fetchCategories();
    } finally {
      setAdding(false);
    }
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditName(cat.name);
  };

  const saveEdit = async () => {
    if (!editingId) return;
    try {
      const res = await fetch(`/api/admin/categories/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName }),
      });
      if (res.ok) {
        setEditingId(null);
        fetchCategories();
      }
    } catch {
      // ignore
    }
  };

  const handleDelete = async (id: string) => {
    setError("");
    try {
      const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "فشل حذف الفئة");
        return;
      }
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setError("فشل حذف الفئة");
    }
  };

  return (
    <div>
      <h1 className="font-display italic text-3xl mb-8">الفئات</h1>

      <form onSubmit={handleAdd} className="flex items-center gap-3 mb-6">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="اسم فئة جديدة..."
          className="flex-1 bg-[#1A1815] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#C9A876]"
        />
        <button
          type="submit"
          disabled={adding}
          className="flex items-center gap-2 bg-[#C9A876] text-[#1A1815] font-bold px-5 py-3 rounded-xl hover:bg-[#E8DCC8] transition-colors disabled:opacity-50"
        >
          <Plus size={18} />
          إضافة
        </button>
      </form>

      {error && (
        <div className="bg-red-950/40 text-red-300 text-sm rounded-xl px-4 py-3 mb-5">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-white/40">جارٍ التحميل...</p>
      ) : (
        <div className="space-y-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between bg-[#1A1815] border border-white/5 rounded-xl px-5 py-4"
            >
              {editingId === cat.id ? (
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                  className="flex-1 bg-[#0F0E0C] border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-[#C9A876] me-3"
                />
              ) : (
                <div>
                  <span className="font-bold">{cat.name}</span>
                  <span className="text-white/40 text-sm ms-3">
                    {cat._count.products} منتج
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2">
                {editingId === cat.id ? (
                  <>
                    <button onClick={saveEdit} className="p-2 text-green-400 hover:bg-white/5 rounded-lg">
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-2 text-white/50 hover:bg-white/5 rounded-lg"
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEdit(cat)}
                      className="p-2 text-white/50 hover:bg-white/5 rounded-lg"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="p-2 text-red-400 hover:bg-white/5 rounded-lg"
                    >
                      <Trash2 size={16} />
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
